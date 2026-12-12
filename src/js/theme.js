/**
 * theme.js — pengalih tema terang/gelap.
 *
 * Kondisi awal (sebelum paint) sudah ditangani oleh skrip inline di <head>
 * supaya tidak ada kedipan tema. Modul ini hanya menangani tombol & sinkronisasi.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var toggles = document.querySelectorAll("[data-theme-toggle]");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function readStored() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function isDark() {
    return root.classList.contains("dark");
  }

  /** Samakan label & atribut aksesibilitas dengan tema aktif. */
  function sync() {
    var dark = isDark();
    for (var i = 0; i < toggles.length; i += 1) {
      var btn = toggles[i];
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("title", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
      var label = btn.querySelector("[data-theme-label]");
      if (label) {
        label.textContent = dark ? "Mode terang" : "Mode gelap";
      }
    }
  }

  function apply(dark) {
    root.classList.toggle("dark", dark);
    sync();
  }

  for (var i = 0; i < toggles.length; i += 1) {
    toggles[i].addEventListener("click", function () {
      var next = !isDark();
      apply(next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch (e) {
        /* penyimpanan diblokir — tema tetap berlaku untuk sesi ini */
      }
    });
  }

  /* Ikuti preferensi sistem selama pengunjung belum memilih sendiri. */
  function onSystemChange(event) {
    if (readStored()) return;
    apply(event.matches);
  }
  if (mq.addEventListener) {
    mq.addEventListener("change", onSystemChange);
  } else if (mq.addListener) {
    mq.addListener(onSystemChange);
  }

  /* Sinkronkan antar tab. */
  window.addEventListener("storage", function (event) {
    if (event.key !== "theme") return;
    apply(event.newValue === "dark");
  });

  sync();
})();
