(function () {
  var PLAYLIST_SOURCES = {
    mx: [
      "https://raw.githubusercontent.com/BuddyChewChew/pluto/refs/heads/main/pluto_mx.m3u",
      "https://i.mjh.nz/PlutoTV/all.m3u8"
    ],
    es: [
      "https://raw.githubusercontent.com/BuddyChewChew/pluto/refs/heads/main/pluto_es.m3u",
      "https://i.mjh.nz/PlutoTV/es.m3u8"
    ],
    us: [
      "https://raw.githubusercontent.com/BuddyChewChew/pluto/refs/heads/main/pluto_us.m3u",
      "https://i.mjh.nz/PlutoTV/us.m3u8"
    ]
  };

  var homeView = document.getElementById("home-view");
  var iptvView = document.getElementById("iptv-view");
  var regionTitle = document.getElementById("iptv-region-title");
  var statusEl = document.getElementById("channel-status");
  var listEl = document.getElementById("channel-list");
  var videoEl = document.getElementById("video-player");
  var nowTitleEl = document.getElementById("now-playing-title");
  var nowGroupEl = document.getElementById("now-playing-group");
  var backBtn = document.getElementById("btn-back-home");

  function getFocusable() {
    var container = iptvView.classList.contains("hidden") ? homeView : iptvView;
    return Array.prototype.slice.call(container.querySelectorAll(".focusable"));
  }

  function focusElement(el) {
    if (!el) return;
    var all = document.querySelectorAll(".is-focused");
    for (var i = 0; i < all.length; i++) {
      all[i].classList.remove("is-focused");
    }
    el.classList.add("is-focused");
    el.focus();
    if (el.scrollIntoView) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function parseM3U(text) {
    var lines = text.split(/\r?\n/);
    var channels = [];
    var current = null;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf("#EXTINF:") === 0) {
        var groupMatch = line.match(/group-title="([^"]*)"/i);
        var commaIdx = line.lastIndexOf(",");
        var name = commaIdx !== -1 ? line.slice(commaIdx + 1).trim() : "Canal Pluto TV";
        current = {
          name: name || "Canal Pluto TV",
          group: groupMatch ? groupMatch[1] : "Pluto TV"
        };
      } else if (line.indexOf("#") !== 0 && current) {
        current.url = line;
        channels.push(current);
        current = null;
      }
    }
    return channels;
  }

  function fetchFirstWorking(urls, idx) {
    if (idx >= urls.length) {
      return Promise.reject(new Error("No se pudo cargar ninguna lista M3U."));
    }
    return fetch(urls[idx])
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (txt) {
        var parsed = parseM3U(txt);
        if (!parsed.length) throw new Error("Lista vacía");
        return parsed;
      })
      .catch(function () {
        return fetchFirstWorking(urls, idx + 1);
      });
  }

  function playChannel(ch) {
    nowTitleEl.textContent = ch.name;
    nowGroupEl.textContent = "Categoría: " + ch.group + " • Cargando señal en vivo...";
    videoEl.src = ch.url;
    var playPromise = videoEl.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {
        nowGroupEl.textContent = "Categoría: " + ch.group + " • Presiona Play en el control si no inicia automáticamente.";
      });
    }
  }

  function openIptv(region, label) {
    homeView.classList.add("hidden");
    iptvView.classList.remove("hidden");
    regionTitle.textContent = label;
    statusEl.textContent = "Cargando canales de " + label + "...";
    listEl.innerHTML = "";
    focusElement(backBtn);

    var urls = PLAYLIST_SOURCES[region] || PLAYLIST_SOURCES.mx;
    fetchFirstWorking(urls, 0)
      .then(function (channels) {
        statusEl.textContent = channels.length + " canales disponibles";
        var limit = Math.min(channels.length, 250);
        for (var i = 0; i < limit; i++) {
          (function (ch) {
            var btn = document.createElement("button");
            btn.className = "focusable channel-item";
            btn.innerHTML =
              '<span class="ch-name"></span><span class="ch-group"></span>';
            btn.querySelector(".ch-name").textContent = ch.name;
            btn.querySelector(".ch-group").textContent = ch.group;
            btn.addEventListener("click", function () {
              playChannel(ch);
            });
            listEl.appendChild(btn);
          })(channels[i]);
        }
        var firstCh = listEl.querySelector(".channel-item");
        if (firstCh) {
          focusElement(firstCh);
          playChannel(channels[0]);
        }
      })
      .catch(function (err) {
        statusEl.textContent = "Error al cargar M3U: " + err.message + ". Prueba abrir Pluto TV Web desde Inicio.";
      });
  }

  function backToHome() {
    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();
    iptvView.classList.add("hidden");
    homeView.classList.remove("hidden");
    var first = homeView.querySelector(".focusable");
    focusElement(first);
  }

  backBtn.addEventListener("click", backToHome);

  var cards = document.querySelectorAll(".card");
  for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener("click", function () {
      var action = this.getAttribute("data-action");
      if (action === "web") {
        window.location.href = this.getAttribute("data-url");
      } else if (action === "iptv") {
        openIptv(this.getAttribute("data-region"), this.getAttribute("data-label"));
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    var key = e.key || "";
    var code = e.keyCode || 0;

    // LG webOS Back key = 461
    if (code === 461 || key === "Escape" || key === "Backspace") {
      if (!iptvView.classList.contains("hidden")) {
        e.preventDefault();
        backToHome();
      }
      return;
    }

    var focusables = getFocusable();
    if (!focusables.length) return;
    var currentIdx = focusables.indexOf(document.activeElement);
    if (currentIdx === -1) currentIdx = 0;

    if (key === "ArrowRight" || code === 39) {
      e.preventDefault();
      focusElement(focusables[(currentIdx + 1) % focusables.length]);
    } else if (key === "ArrowLeft" || code === 37) {
      e.preventDefault();
      focusElement(focusables[(currentIdx - 1 + focusables.length) % focusables.length]);
    } else if (key === "ArrowDown" || code === 40) {
      e.preventDefault();
      var stepDown = iptvView.classList.contains("hidden") ? 3 : 1;
      focusElement(focusables[Math.min(currentIdx + stepDown, focusables.length - 1)]);
    } else if (key === "ArrowUp" || code === 38) {
      e.preventDefault();
      var stepUp = iptvView.classList.contains("hidden") ? 3 : 1;
      focusElement(focusables[Math.max(currentIdx - stepUp, 0)]);
    } else if (key === "Enter" || code === 13) {
      if (document.activeElement && document.activeElement.click) {
        e.preventDefault();
        document.activeElement.click();
      }
    }
  });

  window.addEventListener("load", function () {
    var first = homeView.querySelector(".focusable");
    focusElement(first);
  });
})();
