
/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close menu after clicking a navigation link

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    });

  });

  // Close menu when clicking outside

  document.addEventListener("click", event => {

    if (
      !menuToggle.contains(event.target) &&
      !navLinks.contains(event.target)
    ) {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    }

  });

}


/* ========================================
   2. SCROLL REVEAL ANIMATIONS
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.15
  }

);

revealElements.forEach(element => {

  revealObserver.observe(element);

});


/* ========================================
   3. SMOOTH SCROLLING
======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(event) {

    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


/* ========================================
   4. ACTIVE NAVIGATION LINK
======================================== */

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

const activeSectionObserver = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        navigationLinks.forEach(link => {

          link.classList.remove("active-link");

          if (
            link.getAttribute("href") ===
            `#${entry.target.id}`
          ) {

            link.classList.add("active-link");

          }

        });

      }

    });

  },

  {
    rootMargin: "-25% 0px -60% 0px"
  }

);

sections.forEach(section => {

  activeSectionObserver.observe(section);

});


/* ========================================
   5. HEADER SCROLL EFFECT
======================================== */

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 30) {

    header.classList.add("scrolled");

  } else {

    header.classList.remove("scrolled");

  }

});


/* ========================================
   6. FOOTER CURRENT YEAR
======================================== */

const copyright = document.querySelector(".copyright");

if (copyright) {

  copyright.textContent =
    `© ${new Date().getFullYear()} Riwaj Neupane. All rights reserved.`;

}


/* ========================================
   7. PAGE LOAD EFFECT
======================================== */

window.addEventListener("load", () => {

  document.body.classList.add("page-loaded");

});

