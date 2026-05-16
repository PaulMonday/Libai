// Subtle fade-in for each poem card as it scrolls into view.
(function () {
  "use strict";

  var poems = document.querySelectorAll(".poem");

  if (!("IntersectionObserver" in window)) {
    poems.forEach(function (el) { el.style.opacity = 1; });
    return;
  }

  poems.forEach(function (el) {
    el.style.opacity = 0;
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.15 });

  poems.forEach(function (el) { observer.observe(el); });
})();
