import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const GITHUB_USER = "mathiusvelasque";
const REPO_NAME = "lg-webos-homebrew-hub";
const RELEASE_TAG = "v1.0.0";
const PAGES_BASE = `https://${GITHUB_USER}.github.io/${REPO_NAME}`;
const RELEASE_BASE = `https://github.com/${GITHUB_USER}/${REPO_NAME}/releases/download/${RELEASE_TAG}`;
const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO_NAME}`;

// ---------- Minimal PNG encoder (RGBA -> valid PNG) ----------
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

function renderPlutoIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const dx = (x - cx) / (size / 2);
      const dy = (y - cy) / (size / 2);
      const dist = Math.hypot(dx, dy);

      // Dark navy rounded backdrop
      let r = 14, g = 18, b = 32, a = 255;

      // Yellow-orange planet circle
      if (dist < 0.56) {
        r = 250;
        g = Math.round(204 - (dy + 0.6) * 55);
        b = 21;
      }
      // Orbital ring
      const rx = dx * 0.85 + dy * 0.38;
      const ry = -dx * 0.38 + dy * 0.85;
      const ring = Math.hypot(rx / 0.86, ry / 0.28);
      if (ring > 0.82 && ring < 1.02 && (ry > -0.05 || dist >= 0.56)) {
        r = 34; g = 211; b = 238;
      }
      // Play triangle in center
      if (dx > -0.14 && dx < 0.24 && Math.abs(dy) < (0.24 - dx) * 0.65) {
        r = 11; g = 13; b = 20;
      }

      buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = a;
    }
  }
  return encodePng(size, size, buf);
}

function renderTikTokIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const dx = (x - cx) / (size / 2);
      const dy = (y - cy) / (size / 2);

      let r = 11, g = 11, b = 15, a = 255;

      const inNote = (ox, oy) => {
        const nx = dx - ox;
        const ny = dy - oy;
        const stem = nx > 0.02 && nx < 0.19 && ny > -0.52 && ny < 0.32;
        const headDist = Math.hypot(nx + 0.1, ny - 0.3);
        const head = headDist < 0.27 && headDist > 0.1;
        const flagDist = Math.hypot(nx - 0.36, ny + 0.32);
        const flag = flagDist < 0.34 && flagDist > 0.16 && nx > 0.04 && ny < -0.12;
        return stem || head || flag;
      };

      const cyan = inNote(-0.05, -0.04);
      const pink = inNote(0.05, 0.04);
      const white = inNote(0, 0);

      if (cyan) { r = 37; g = 244; b = 238; }
      if (pink) { r = 254; g = 44; b = 85; }
      if (white) { r = 255; g = 255; b = 255; }

      buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = a;
    }
  }
  return encodePng(size, size, buf);
}

// ---------- Minimal USTAR TAR + GNU AR (.ipk) builder ----------
function writeOctal(buf, offset, length, value) {
  const str = value.toString(8).padStart(length - 1, "0");
  buf.write(str.slice(-(length - 1)), offset, length - 1, "ascii");
  buf[offset + length - 1] = 0;
}

function tarEntry(name, content, mode = 0o644, typeflag = "0") {
  const header = Buffer.alloc(512, 0);
  const data = content ? Buffer.from(content) : Buffer.alloc(0);

  header.write(name, 0, Math.min(name.length, 100), "utf8");
  writeOctal(header, 100, 8, mode);
  writeOctal(header, 108, 8, 0);
  writeOctal(header, 116, 8, 0);
  writeOctal(header, 124, 12, data.length);
  writeOctal(header, 136, 12, Math.floor(Date.now() / 1000));
  header.fill(0x20, 148, 156); // checksum placeholder
  header.write(typeflag, 156, 1, "ascii");
  header.write("ustar\0", 257, 6, "ascii");
  header.write("00", 263, 2, "ascii");
  header.write("root", 265, 4, "ascii");
  header.write("root", 297, 4, "ascii");

  let sum = 0;
  for (let i = 0; i < 512; i++) sum += header[i];
  writeOctal(header, 148, 7, sum);
  header[155] = 0x20;

  const padLen = (512 - (data.length % 512)) % 512;
  return Buffer.concat([header, data, Buffer.alloc(padLen, 0)]);
}

function createTarGz(entries) {
  const chunks = [];
  for (const e of entries) {
    chunks.push(tarEntry(e.name, e.content, e.mode, e.typeflag));
  }
  chunks.push(Buffer.alloc(1024, 0)); // EOF marker
  return zlib.gzipSync(Buffer.concat(chunks), { level: 9 });
}

function arEntry(name, data) {
  const header = Buffer.alloc(60, 0x20);
  const mtime = Math.floor(Date.now() / 1000).toString();
  header.write(name.padEnd(16, " ").slice(0, 16), 0, 16, "ascii");
  header.write(mtime.padEnd(12, " ").slice(0, 12), 16, 12, "ascii");
  header.write("0     ", 28, 6, "ascii");
  header.write("0     ", 34, 6, "ascii");
  header.write("100644  ", 40, 8, "ascii");
  header.write(String(data.length).padEnd(10, " ").slice(0, 10), 48, 10, "ascii");
  header.write("`\n", 58, 2, "ascii");
  const pad = data.length % 2 === 1 ? Buffer.from("\n") : Buffer.alloc(0);
  return Buffer.concat([header, data, pad]);
}

function buildIpk(appDir, appInfo, outPath) {
  const appId = appInfo.id;
  const version = appInfo.version;
  const files = fs.readdirSync(appDir);

  const dataEntries = [
    { name: "./usr/", content: null, mode: 0o755, typeflag: "5" },
    { name: "./usr/palm/", content: null, mode: 0o755, typeflag: "5" },
    { name: "./usr/palm/applications/", content: null, mode: 0o755, typeflag: "5" },
    { name: `./usr/palm/applications/${appId}/`, content: null, mode: 0o755, typeflag: "5" },
  ];

  let installedSizeBytes = 0;
  for (const f of files) {
    const full = path.join(appDir, f);
    if (fs.statSync(full).isFile()) {
      const content = fs.readFileSync(full);
      installedSizeBytes += content.length;
      dataEntries.push({
        name: `./usr/palm/applications/${appId}/${f}`,
        content,
        mode: 0o644,
        typeflag: "0",
      });
    }
  }

  const dataTarGz = createTarGz(dataEntries);

  const controlText = [
    `Package: ${appId}`,
    `Version: ${version}`,
    `Section: misc`,
    `Priority: optional`,
    `Architecture: all`,
    `Installed-Size: ${installedSizeBytes}`,
    `Maintainer: ${appInfo.vendor || GITHUB_USER}`,
    `Description: ${appInfo.appDescription || appInfo.title}`,
    `webOS-Package-Format-Version: 2`,
    `webOS-Packager-Version: 1.0.0`,
    "",
  ].join("\n");

  const controlTarGz = createTarGz([
    { name: "./control", content: Buffer.from(controlText, "utf8"), mode: 0o644, typeflag: "0" },
  ]);

  const debianBinary = Buffer.from("2.0\n", "ascii");
  const arArchive = Buffer.concat([
    Buffer.from("!<arch>\n", "ascii"),
    arEntry("debian-binary", debianBinary),
    arEntry("control.tar.gz", controlTarGz),
    arEntry("data.tar.gz", dataTarGz),
  ]);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, arArchive);

  const sha256 = crypto.createHash("sha256").update(arArchive).digest("hex");
  return { size: arArchive.length, sha256 };
}

// ---------- Main Build ----------
const APPS = [
  {
    folder: "pluto-tv",
    category: "media",
    iconRenderer: renderPlutoIcon,
    shortDescription: "Pluto TV Web por región (LatAm, España, USA) + Reproductor IPTV M3U integrado.",
  },
  {
    folder: "tiktok-tv",
    category: "media",
    iconRenderer: renderTikTokIcon,
    shortDescription: "Lanzador de TikTok para televisores LG webOS con navegación por control remoto.",
  },
];

fs.mkdirSync(path.join(ROOT, "icons"), { recursive: true });
fs.mkdirSync(path.join(ROOT, "manifests"), { recursive: true });
fs.mkdirSync(path.join(ROOT, "releases"), { recursive: true });

const packages = [];

for (const app of APPS) {
  const appDir = path.join(ROOT, "apps", app.folder);
  const appInfo = JSON.parse(fs.readFileSync(path.join(appDir, "appinfo.json"), "utf8"));

  // Generate PNG icons (80x80, 130x130 inside app, 160x160 for repo)
  fs.writeFileSync(path.join(appDir, "icon.png"), app.iconRenderer(80));
  fs.writeFileSync(path.join(appDir, "largeIcon.png"), app.iconRenderer(130));
  fs.writeFileSync(path.join(ROOT, "icons", `${appInfo.id}.png`), app.iconRenderer(160));

  const ipkFileName = `${appInfo.id}_${appInfo.version}_all.ipk`;
  const ipkOutPath = path.join(ROOT, "releases", ipkFileName);
  const { size, sha256 } = buildIpk(appDir, appInfo, ipkOutPath);

  const manifest = {
    id: appInfo.id,
    version: appInfo.version,
    type: appInfo.type || "web",
    title: appInfo.title,
    appDescription: appInfo.appDescription,
    iconUri: `${PAGES_BASE}/icons/${appInfo.id}.png`,
    sourceUrl: REPO_URL,
    rootRequired: false,
    ipkUrl: `${RELEASE_BASE}/${ipkFileName}`,
    ipkHash: { sha256 },
    ipkSize: size,
  };

  const manifestFile = `${appInfo.id}.manifest.json`;
  fs.writeFileSync(
    path.join(ROOT, "manifests", manifestFile),
    JSON.stringify(manifest, null, 2) + "\n"
  );

  packages.push({
    id: appInfo.id,
    title: appInfo.title,
    iconUri: manifest.iconUri,
    manifestUrl: `${PAGES_BASE}/manifests/${manifestFile}`,
    manifest,
    pool: "main",
    category: app.category,
    shortDescription: app.shortDescription,
    fullDescriptionUrl: REPO_URL,
  });

  console.log(`Built ${ipkFileName} (${size} bytes) sha256=${sha256}`);
}

const repoJson = {
  paging: {
    page: 1,
    count: packages.length,
    maxPage: 1,
    itemsTotal: packages.length,
  },
  packages,
};

fs.writeFileSync(path.join(ROOT, "repo.json"), JSON.stringify(repoJson, null, 2) + "\n");
console.log("Generated repo.json and manifests successfully.");
