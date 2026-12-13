/**
 * nav.js — drawer navigasi seluler, status header, dan scroll-spy.
 *
 * Semua perilaku bersifat progressive enhancement: tanpa JS, seluruh tautan
 * navigasi desktop tetap berfungsi dan konten tetap dapat diakses.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var panel = document.querySelector("[data-nav-panel]");
  var backdrop = document.querySelector("[data-nav-backdrop]");
  var closeBtn = document.querySelector("[data-nav-close]");

  /* ── Tahun berjalan di footer ───────────────────────────────────── */
  var yearEl = document.querySelector("[data-current-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ── Header berubah saat halaman digulir ────────────────────────── */
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Scroll-spy: tandai tautan aktif dengan aria-current ────────── */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav-link]"));
  var linkMap = {};
  links.forEach(function (link) {
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    if (!id) return;
    if (!linkMap[id]) linkMap[id] = [];
    linkMap[id].push(link);
  });
  var ids = Object.keys(linkMap);

  function setActive(id) {
    links.forEach(function (link) {
      link.removeAttribute("aria-current");
    });
    (linkMap[id] || []).forEach(function (link) {
      link.setAttribute("aria-current", "true");
    });
  }

  if (ids.length && "IntersectionObserver" in window) {
    var ratios = {};
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          ratios[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        var bestId = null;
        var bestRatio = 0;
        ids.forEach(function (id) {
          var ratio = ratios[id] || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) setActive(bestId);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    ids.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* ── Drawer seluler ─────────────────────────────────────────────── */
  if (!toggle || !panel) return;

  var isOpen = false;
  var lastFocused = null;

  function focusableInPanel() {
    var nodes = panel.querySelectorAll("a[href], button:not([disabled])");
    return Array.prototype.filter.call(nodes, function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0;
    });
  }

  function onKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;

    var items = focusableInPanel();
    if (!items.length) return;

    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    lastFocused = document.activeElement;

    panel.removeAttribute("inert");
    panel.setAttribute("data-open", "true");
    if (backdrop) backdrop.setAttribute("data-open", "true");
    toggle.setAttribute("aria-expanded", "true");
    root.classList.add("nav-open");

    var items = focusableInPanel();
    if (items.length) items[0].focus();
    document.addEventListener("keydown", onKeydown);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;

    panel.setAttribute("data-open", "false");
    if (backdrop) backdrop.setAttribute("data-open", "false");
    toggle.setAttribute("aria-expanded", "false");
    root.classList.remove("nav-open");
    panel.setAttribute("inert", "");
    document.removeEventListener("keydown", onKeydown);

    if (lastFocused && lastFocused !== document.body && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    } else {
      /* Jangan pernah meninggalkan fokus di <body> — kembalikan ke tombol menu. */
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backdrop) backdrop.addEventListener("click", close);

  panel.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a[href]") : null;
    if (link) close();
  });

  /* Tutup drawer bila layar melebar ke ukuran desktop. */
  var desktop = window.matchMedia("(min-width: 1024px)");
  function onBreakpoint(event) {
    if (event.matches) close();
  }
  if (desktop.addEventListener) {
    desktop.addEventListener("change", onBreakpoint);
  } else if (desktop.addListener) {
    desktop.addListener(onBreakpoint);
  }
})();
