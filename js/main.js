/**
 * Global UI: mobile navigation, smooth anchor scroll, reduced-motion respect.
 */
(function () {
  "use strict";

  const navToggle = document.querySelector("[data-nav-toggle]");
  const navPanel = document.querySelector("[data-nav-panel]");
  const navBackdrop = document.querySelector("[data-nav-backdrop]");

  function setNavOpen(open) {
    if (!navPanel || !navToggle) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navPanel.classList.toggle("is-open", open);
    if (navBackdrop) navBackdrop.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (navToggle && navPanel) {
    navToggle.addEventListener("click", () => {
      const open = !navPanel.classList.contains("is-open");
      setNavOpen(open);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", () => setNavOpen(false));
  }

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  /** Respect prefers-reduced-motion for optional scroll */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setNavOpen(false);
    });
  });

  /** Subtle reveal on scroll for .reveal elements */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /**
   * Observe .reveal nodes inside a root (e.g. shop grid after filter/sort).
   * @param {ParentNode} [root]
   */
  window.maisonObserveReveals = function (root) {
    const scope = root || document;
    const reveals = scope.querySelectorAll(".reveal:not(.is-visible)");
    if (!reveals.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  };
})();
