
// ONI website interactions
(() => {
  "use strict";

  // Automatically update the copyright year.
  const year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation.
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  const closeNavigation = () => {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const willOpen =
        menuToggle.getAttribute("aria-expanded") !== "true";

      menuToggle.setAttribute("aria-expanded", String(willOpen));

      menuToggle.setAttribute(
        "aria-label",
        willOpen ? "Close navigation" : "Open navigation"
      );

      primaryNav.classList.toggle("is-open", willOpen);
    });

    // Close the menu after selecting a section.
    primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    // Close with Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNavigation();
      }
    });

    // Close when clicking outside the menu.
    document.addEventListener("click", (event) => {
      if (
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNavigation();
      }
    });

    // Reset navigation when returning to desktop width.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeNavigation();
      }
    });
  }

  // Scroll reveal animations.
  const revealTargets = document.querySelectorAll(
    ".section-heading, .intro-layout, .architecture-card, .principle-row, .release-panel, .docs-layout"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    revealTargets.forEach((element) => {
      element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealTargets.forEach((element) => {
      observer.observe(element);
    });
  }
})();
