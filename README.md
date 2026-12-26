# LG webOS Homebrew Hub 🚀📺

Guía completa, mejorada y **repositorio propio de apps (`.ipk`)** para desbloquear, optimizar e instalar aplicaciones fuera de la tienda oficial en televisores **LG Smart TV (webOS)**.

Incluye:
- Guía ordenada de **lo más seguro (sin root)** hasta los métodos de **root ("puenteo")** y bloqueo de actualizaciones.
- Cómo **desbloquear apps restringidas por país/región** sin rootear la TV.
- **Apps `.ipk` listas para instalar** creadas en este mismo repositorio:
  - 🎵 **TikTok TV Hub** (`com.mathius.tiktoktv`) — Acceso directo a TikTok en pantalla grande con soporte para control remoto + enlace a la app comunitaria `DjVreditel/tiktok-webos`.
  - 📺 **Pluto TV Hub** (`com.mathius.plutotv`) — Selector de región oficial (`pluto.tv` LatAm/Perú, España, USA) + **reproductor IPTV M3U integrado** con listas públicas gratuitas y navegación con control remoto.
- **Repositorio personalizado para webOS Homebrew Channel** alojado en GitHub Pages:
  ```text
  https://mathiusvelasque.github.io/lg-webos-homebrew-hub/repo.json
  ```

---

## 🧭 Índice Rápido

1. [Lo esencial para instalar apps (sin root)](#-1-lo-esencial-para-instalar-apps-sin-rootear-la-tele)
2. [Cómo desbloquear apps de otros países](#-2-cómo-desbloquear-apps-bloqueadas-por-país-sin-root)
3. [Cómo instalar TikTok y Pluto TV (nuestras apps .ipk)](#-3-apps-propias-de-este-repositorio-tiktok-tv-y-pluto-tv)
4. [Métodos para "puentear" / Rootear la tele](#-4-métodos-para-puentear--rootear-la-tele)
5. [Catálogo mejorado de las mejores apps Homebrew](#-5-catálogo-mejorado-de-las-mejores-apps-en-github-para-lg-webos)
6. [Estructura del proyecto y cómo compilar tus propias apps](#-6-estructura-del-repositorio)

---

## 🟢 1. Lo esencial para instalar apps (sin rootear la tele)

No necesitas hacerle root a tu TV LG para instalar la gran mayoría de apps de la comunidad (incluyendo **YouTube sin anuncios**, **TikTok**, **Pluto TV**, **Kodi**, **Jellyfin** o **Moonlight**). Solo necesitas activar el **Modo Desarrollador** oficial de LG y estas dos herramientas:

- **[webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop)** (Windows, Mac y Linux):
  El mejor programa de PC para controlar tu televisor sin instalar el SDK pesado de LG ni usar consola. Conectas la TV por Wi-Fi, instalas archivos `.ipk` con un clic, gestionas archivos y puedes configurar la **renovación automática del contador de horas del Modo Desarrollador** para que las apps nunca se borren.
- **[webOS Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel)**:
  Es la tienda alternativa oficial de la comunidad. Una vez instalada en tu TV, puedes buscar, instalar y actualizar apps extraoficiales directamente con el control remoto, además de añadir **repositorios personalizados de GitHub** (como este mismo).

> 📖 Guía paso a paso completa: [docs/01-modo-desarrollador.md](docs/01-modo-desarrollador.md)

---

## 🌍 2. Cómo desbloquear apps bloqueadas por país (sin root)

Muchas apps oficiales (como **Pluto TV**, **TikTok TV**, **Twitch**, **Tubi**, **Plex** o apps de streaming internacionales) no aparecen en la LG Content Store de ciertos países. Tienes **3 formas seguras** de conseguirlas sin root:

1. **Cambiar el País de Servicios LG en tu TV (más rápido):**
   `Configuración` → `General` → `Sistema` → `Ubicación` → `País de servicios LG` → Desmarca *Establecer automáticamente* y elige **Estados Unidos**, **España** o **México**. La TV reiniciará la tienda y aparecerán las apps oficiales de esa región.
2. **Descargar el `.ipk` oficial de otra región sin cambiar el país de tu TV:**
   Usa la herramienta comunitaria **[lennylxx/lg-ipk-download](https://github.com/lennylxx/lg-ipk-download)** para consultar y descargar paquetes `.ipk` oficiales de la tienda LG de otros países e instalarlos con *webOS Dev Manager*.
3. **Instalar apps Homebrew y repositorios personalizados:**
   Instala las apps de este repositorio o de la comunidad directamente desde **webOS Homebrew Channel** o **webOS Dev Manager**.

> 📖 Detalles y trucos de región: [docs/03-desbloquear-apps.md](docs/03-desbloquear-apps.md)

---

## 🎬 3. Apps propias de este repositorio: TikTok TV y Pluto TV

### Opción A: Instalar directo desde tu TV con Homebrew Channel (recomendado)
1. Abre **Homebrew Channel** en tu TV LG.
2. Entra a **Settings (Ajustes)** → **Add Repository (Agregar repositorio)**.
3. Escribe esta URL:
   ```text
   https://mathiusvelasque.github.io/lg-webos-homebrew-hub/repo.json
   ```
4. Guarda y recarga: te aparecerán listas para instalar **Pluto TV Hub** y **TikTok TV Hub**.

### Opción B: Descargar los `.ipk` e instalar desde PC con webOS Dev Manager
Descarga los archivos `.ipk` desde la pestaña **[Releases](https://github.com/mathiusvelasque/lg-webos-homebrew-hub/releases)** o la carpeta [`releases/`](releases/) y arrástralos a **webOS Dev Manager**:

| App | Package ID | Qué incluye |
| :--- | :--- | :--- |
| **Pluto TV Hub** | `com.mathius.plutotv` | Acceso directo a **Pluto TV Web** por región (LatAm/Perú, España, USA) + **Modo IPTV integrado** con listas M3U públicas gratuitas, buscador, categorías y control 100% con mando/flechas. |
| **TikTok TV Hub** | `com.mathius.tiktoktv` | Lanzador optimizado para TV hacia **TikTok Web / TV / Explorar / En Vivo** con soporte de control remoto (arriba/abajo, OK, volver). |

> 💡 **Alternativa comunitaria adicional para TikTok:**
> También puedes agregar en Homebrew Channel el cliente comunitario **[DjVreditel/tiktok-webos](https://github.com/DjVreditel/tiktok-webos)** usando su repositorio:
> - Corto: `https://tinyurl.com/lg-tiktok`
> - Directo: `https://raw.githubusercontent.com/DjVreditel/tiktok-webos/main/HomebrewChannel/tiktok.txt`

> 📺 **¿Usas Kodi o webOS IPTV Player?** Mira las listas M3U autoactualizables de Pluto TV en [`playlists/README.md`](playlists/README.md).

---

## 🔓 4. Métodos para "puentear" / Rootear la tele

Hacer root elimina el límite de horas del Modo Desarrollador, permite **bloquear actualizaciones automáticas (OTA)**, quitar publicidad del menú de inicio, usar scripts de *debloat* y habilitar acceso SSH permanente.

### ⚠️ Paso 0 OBLIGATORIO antes de intentar root
1. **Desactiva de inmediato "Actualización automática"** en tu TV (`Configuración` → `Soporte` → `Actualización de software`). Un firmware nuevo parchea los exploits de forma irreversible.
2. Verifica compatibilidad en **[cani.rootmy.tv](https://cani.rootmy.tv)** (respaldado por [`webosbrew/caniroot`](https://github.com/webosbrew/caniroot)): ingresa tu modelo exacto de TV y versión de firmware (por ejemplo, `04.60.92`) para ver qué exploit funciona actualmente.

### Exploits principales en GitHub
- **[DejaVuln (`throwaway96/dejavuln-autoroot`)](https://github.com/throwaway96/dejavuln-autoroot):** Funciona desde un **pendrive USB** en webOS 3.5+ (no parcheados). Copias los archivos al USB, abres el `.mp3` especial desde el reproductor de música de la TV e instala Homebrew Channel con permisos root automáticamente.
- **[faultmanager-autoroot (`throwaway96/faultmanager-autoroot`)](https://github.com/throwaway96/faultmanager-autoroot):** Exploit moderno para webOS 4.0 hasta 10.0 (algunos firmwares recientes de webOS 5+ ya están parcheados). Se ejecuta por SSH aprovechando el Modo Desarrollador.
- **[RootMy.TV (`RootMyTV/RootMyTV.github.io`)](https://github.com/RootMyTV/RootMyTV.github.io):** Método clásico desde el navegador web de la TV (parcheado en la mayoría de TVs actualizadas desde 2022).

> ⚠️ **Riesgo de Brick:** Los televisores LG **no tienen modo recovery**. Ejecutar los scripts de root suele ser seguro si sigues las instrucciones exactas, pero modificar particiones del sistema sin cuidado puede dejar la TV inutilizable.
> 📖 Guía completa de root, bloqueo OTA y debloat: [docs/02-root-y-seguridad.md](docs/02-root-y-seguridad.md)

---

## ⭐ 5. Catálogo mejorado de las mejores apps en GitHub para LG webOS

### 🎥 Streaming y Video sin anuncios
- **[YouTube AdFree (`webosbrew/youtube-webos`)](https://github.com/webosbrew/youtube-webos):** Reemplaza el YouTube oficial por una versión sin anuncios con **SponsorBlock** integrado (salta menciones pagadas automáticamente). *No requiere root.*
- **Twitch AdFree (vía Homebrew Channel / `webosbrew/apps-repo`):** Cliente comunitario de Twitch para webOS con bloqueo de anuncios. *No requiere root.*
- **[TikTok webOS (`DjVreditel/tiktok-webos`)](https://github.com/DjVreditel/tiktok-webos) + TikTok TV Hub (este repo):** TikTok en tu TV LG. *No requiere root.*
- **Pluto TV Hub (este repo) + Listas M3U:** Canales en vivo y películas gratis de Pluto TV. *No requiere root.*

### 🎞️ Multimedia, Servidores e IPTV
- **Kodi (webOS port):** El centro multimedia definitivo (complementos, IPTV, discos en red, scrapers). *No requiere root.*
- **Jellyfin / Plex / Crunchyroll:** Clientes nativos para tus servidores multimedia y anime disponibles en [`webosbrew/apps-repo`](https://github.com/webosbrew/apps-repo).
- **webOS IPTV Player / IPTVX:** Reproductores rápidos para listas M3U (compatibles con las listas de Pluto TV incluidas en este repo).

### 🎮 Gaming y Emulación
- **Moonlight para webOS:** Transmite juegos de tu PC (usando **Sunshine** o NVIDIA GameStream) a tu TV por red local con latencia mínima. *No requiere root.*
- **RetroArch:** Emulador todo-en-uno (NES, SNES, PS1, GBA, Sega, Arcade) directo en el hardware de la TV. *No requiere root.*
- **3D Pinball: Space Cadet:** Puerto nativo del clásico de Windows.

### 🛠️ Sistema, Interfaz, Ambilight y Privacidad
- **[Home Chooser (`webosbrew/home-chooser`)](https://github.com/webosbrew/home-chooser):** Reemplaza o complementa la pantalla de inicio lenta y llena de publicidad de LG por un launcher limpio.
- **[Hyperion / PicCap / HyperHDR (`webosbrew/hyperion-webos`)](https://github.com/webosbrew/hyperion-webos):** Captura la imagen de la pantalla en tiempo real para sincronizar tiras LED traseras tipo Ambilight. *Requiere root.*
- **WireGuard VPN / webOS Terminal / VNCServer:** Herramientas de red, VPN directa en la TV y diagnóstico avanzado.
- **Scripts de Debloat (`joshii-h/lg-webos-tv-setup`):** Guías y scripts para apagar telemetría, recomendaciones y anuncios del sistema operativo. *Requiere root.*

> 📖 Catálogo detallado con enlaces y requisitos: [docs/04-catalogo-apps.md](docs/04-catalogo-apps.md)

---

## 📁 6. Estructura del repositorio

```text
lg-webos-homebrew-hub/
├── README.md                 # Esta guía principal
├── index.html                # Web informativa (GitHub Pages)
├── repo.json                 # Repositorio oficial para Homebrew Channel
├── manifests/                # Manifiestos JSON con SHA-256 de cada app
├── icons/                    # Iconos PNG para Homebrew Channel
├── releases/                 # Paquetes .ipk compilados listos para instalar
├── apps/
│   ├── pluto-tv/             # Código fuente de Pluto TV Hub (webOS app)
│   └── tiktok-tv/            # Código fuente de TikTok TV Hub (webOS app)
├── playlists/                # Listas M3U públicas de Pluto TV (LatAm, ES, US)
├── scripts/
│   ├── build-ipks.mjs        # Compila .ipk, genera iconos y actualiza repo.json
│   └── renew-devmode.ps1     # Script para renovar horas del Modo Desarrollador
└── docs/                     # Guías paso a paso
```

### Compilar tus propias apps `.ipk` localmente
Requiere Node.js 18+:
```bash
node scripts/build-ipks.mjs
```
Esto genera los `.ipk` en `releases/`, calcula sus hashes `SHA-256` y actualiza automáticamente `manifests/` y `repo.json`.
