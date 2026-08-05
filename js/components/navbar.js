/**
 * PACE Website — Navbar Component Controller
 */

export function initNavbar() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      hamburgerBtn.setAttribute("aria-expanded", !isExpanded);
      navMenu.classList.toggle("is-open");

      // Toggle body scroll locking when mobile menu is open
      document.body.classList.toggle("no-scroll", !isExpanded);
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        hamburgerBtn.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      }
    });

    // Close menu when clicking a navigation link inside the mobile menu
    navMenu.addEventListener("click", (e) => {
      if (e.target.classList.contains("nav-link")) {
        hamburgerBtn.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      }
    });

    // Close menu when pressing Escape key (accessibility)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        hamburgerBtn.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
        hamburgerBtn.focus();
      }
    });
  }

  // Scroll shrink sticky navigation bar
  const navbarHeader = document.querySelector(".navbar-header");
  if (navbarHeader) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbarHeader.classList.add("shrink");
      } else {
        navbarHeader.classList.remove("shrink");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on load in case the page is loaded scrolled down
    handleScroll();
  }

  // Highlight active link based on current page URL robustly
  const currentPath = window.location.pathname;
  const pathSegment = currentPath.split("/").pop();
  const cleanPath = (pathSegment ? pathSegment.split("?")[0].replace(".html", "") : "") || "index";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    const linkHref = link.getAttribute("href");
    if (!linkHref) return;

    // Strip hash and query parameters from href to prevent highlighting mismatches
    const cleanHref = linkHref.split("#")[0].split("?")[0].replace(".html", "");
    const isHomePath = cleanPath === "index";
    const isHomeHref = cleanHref === "index";

    if (cleanPath === cleanHref || (isHomePath && isHomeHref)) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
