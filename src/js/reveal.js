/**
 * reveal.js — animasi masuk saat elemen memasuki viewport.
 *
 * Dihormati: bila `prefers-reduced-motion: reduce` aktif atau IntersectionObserver
 * tidak tersedia, semua elemen langsung ditampilkan tanpa animasi.
 */
(function () {
  "use strict";

  var els = document.querySelectorAll("[data-reveal]");
  if (!els.length) return;

  function showAll() {
    Array.prototype.forEach.call(els, function (el) {
      el.classList.add("is-visible");
    });
  }

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  Array.prototype.forEach.call(els, function (el) {
    observer.observe(el);
  });

  /* Jika preferensi berubah di tengah sesi, tampilkan semuanya. */
  function onPreferenceChange(event) {
    if (event.matches) {
      observer.disconnect();
      showAll();
    }
  }
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", onPreferenceChange);
  } else if (reducedMotion.addListener) {
    reducedMotion.addListener(onPreferenceChange);
  }
})();
