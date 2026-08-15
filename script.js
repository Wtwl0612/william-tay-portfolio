// Reveal timeline stops, stamps, and cards as they enter the viewport.
// Respects prefers-reduced-motion by doing nothing (CSS handles the fallback).

(function () {
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var targets = document.querySelectorAll(
    ".tl-item, .cert, .edu-card, .manifest-group"
  );

  targets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
