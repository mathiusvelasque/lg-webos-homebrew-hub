(function () {
  var STORAGE_KEY = "tiktok_tv_autolaunch";
  var focusables = Array.prototype.slice.call(document.querySelectorAll(".focusable"));
  var autoBtn = document.getElementById("toggle-autolaunch");
  var autoStateEl = document.getElementById("auto-state");
  var autoBanner = document.getElementById("auto-banner");
  var countdownTimer = null;

  function focusEl(el) {
    if (!el) return;
    for (var i = 0; i < focusables.length; i++) {
      focusables[i].classList.remove("is-focused");
    }
    el.classList.add("is-focused");
    el.focus();
  }

  function cancelAutoLaunch() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
      autoBanner.classList.add("hidden");
    }
  }

  function isAutoEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function updateAutoLabel() {
    autoStateEl.textContent = isAutoEnabled() ? "Activado (3s)" : "Desactivado";
  }

  autoBtn.addEventListener("click", function () {
    cancelAutoLaunch();
    var next = !isAutoEnabled();
    try {
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch (e) {}
    updateAutoLabel();
  });

  var tiles = document.querySelectorAll(".tile");
  for (var i = 0; i < tiles.length; i++) {
    tiles[i].addEventListener("click", function () {
      cancelAutoLaunch();
      var url = this.getAttribute("data-url");
      if (url) window.location.href = url;
    });
  }

  document.addEventListener("keydown", function (e) {
    cancelAutoLaunch();
    var key = e.key || "";
    var code = e.keyCode || 0;
    var idx = focusables.indexOf(document.activeElement);
    if (idx === -1) idx = 0;

    if (key === "ArrowRight" || code === 39) {
      e.preventDefault();
      focusEl(focusables[(idx + 1) % focusables.length]);
    } else if (key === "ArrowLeft" || code === 37) {
      e.preventDefault();
      focusEl(focusables[(idx - 1 + focusables.length) % focusables.length]);
    } else if (key === "ArrowDown" || code === 40) {
      e.preventDefault();
      focusEl(focusables[Math.min(idx + 2, focusables.length - 1)]);
    } else if (key === "ArrowUp" || code === 38) {
      e.preventDefault();
      focusEl(focusables[Math.max(idx - 2, 0)]);
    } else if (key === "Enter" || code === 13) {
      if (document.activeElement && document.activeElement.click) {
        e.preventDefault();
        document.activeElement.click();
      }
    }
  });

  window.addEventListener("load", function () {
    updateAutoLabel();
    focusEl(focusables[0]);

    if (isAutoEnabled()) {
      var secs = 3;
      autoBanner.classList.remove("hidden");
      autoBanner.textContent = "Abriendo TikTok en " + secs + "s... (pulsa cualquier tecla para cancelar)";
      countdownTimer = setInterval(function () {
        secs -= 1;
        if (secs <= 0) {
          cancelAutoLaunch();
          window.location.href = "https://www.tiktok.com/foryou";
        } else {
          autoBanner.textContent = "Abriendo TikTok en " + secs + "s... (pulsa cualquier tecla para cancelar)";
        }
      }, 1000);
    }
  });
})();
