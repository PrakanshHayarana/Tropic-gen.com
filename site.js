
/* =========================================
   TROPIC GEN — SHARED JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================
     1. HEADER SCROLL EFFECT
     ======================================= */

  const header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 35
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  /* =======================================
     2. HAMBURGER MENU
     ======================================= */

  const menuButton = document.querySelector(".menu-toggle");
  const menuOverlay = document.querySelector(".menu-overlay");

  if (menuButton && menuOverlay) {

    function openMenu() {
      menuOverlay.classList.add("active");
      menuOverlay.classList.add("open");

      menuButton.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
    }

    function closeMenu() {
      menuOverlay.classList.remove("active");
      menuOverlay.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }

    function toggleMenu() {
      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    menuButton.addEventListener("click", toggleMenu);

    // Close when clicking outside the menu links.
    menuOverlay.addEventListener("click", (event) => {
      if (event.target === menuOverlay) {
        closeMenu();
      }
    });

    // Close after selecting a menu link.
    menuOverlay.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close with Escape.
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true"
      ) {
        closeMenu();
        menuButton.focus();
      }
    });

    // Start closed.
    closeMenu();
  }


  /* =======================================
     3. SCROLL REVEAL ANIMATIONS
     ======================================= */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
      element.classList.add("is-visible");
    });

  }


  /* =======================================
     4. COOKIE SETTINGS EVENT
     ======================================= */

  window.addEventListener("tg:open-cookie-settings", () => {

    // Find the existing cookie consent banner.
    const cookieBanner =
      document.querySelector(
        "#cookieBanner, #cookie-banner, [data-cookie-banner]"
      );

    if (cookieBanner) {
      cookieBanner.hidden = false;
      cookieBanner.classList.add("show");
      cookieBanner.classList.add("visible");
      cookieBanner.setAttribute("aria-hidden", "false");
    }

    // Let the existing consent system handle
    // reopening and displaying its settings.
    document.dispatchEvent(
      new CustomEvent("tg:show-cookie-settings")
    );

  });


  /* =======================================
     5. IMAGE ERROR HANDLING
     ======================================= */

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {
      image.classList.add("image-error");
      image.setAttribute("data-image-error", "true");
    });

  });


  /* =======================================
     6. PREVENT ACCIDENTAL EMPTY LINKS
     ======================================= */

  document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();
    });

  });


  /* =======================================
     7. CURRENT YEAR
     ======================================= */

  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });


  /* =======================================
     8. PAGE LOADED
     ======================================= */

  document.documentElement.classList.add("js-ready");

});
