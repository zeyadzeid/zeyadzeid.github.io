// Zeyad Zeid, CDE ePortfolio: small progressive-enhancement script.
// The site works fully without JavaScript; this only adds the mobile
// menu toggle, active-nav highlighting and a gentle scroll reveal.
(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight the current page in the nav
  var here = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    var target = (link.getAttribute("href") || "").split("#")[0].split("/").pop();
    if (target && target === here) link.setAttribute("aria-current", "page");
  });

  // Gentle reveal on scroll (skipped for reduced-motion users)
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
})();

// Certificates page: category filter plus live search (vanilla JS).
// Cards are plain HTML, so the full list is readable without JavaScript.
(function () {
  "use strict";
  var grid = document.getElementById("cert-grid");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".cert-card"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var search = document.getElementById("cert-search");
  var count = document.getElementById("cert-count");
  var empty = document.getElementById("cert-empty");
  var active = "all";

  function apply() {
    var q = search && search.value ? search.value.trim().toLowerCase() : "";
    var shown = 0;
    cards.forEach(function (card) {
      var catOk = active === "all" || card.getAttribute("data-category") === active;
      var textOk = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1;
      var show = catOk && textOk;
      card.hidden = !show;
      if (show) shown += 1;
    });
    if (count) {
      count.textContent = "Showing " + shown + " of " + cards.length + " certificates and awards.";
    }
    if (empty) empty.hidden = shown !== 0;
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      active = btn.getAttribute("data-filter") || "all";
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      apply();
    });
  });
  if (search) search.addEventListener("input", apply);
  apply();
})();
