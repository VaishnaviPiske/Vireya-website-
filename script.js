
/* =========================================
   VIREYA
   INTERACTIONS & ANIMATIONS
========================================= */


/* =========================================
   01. PAGE LOADER
========================================= */

const pageLoader = document.getElementById("pageLoader");

function hidePageLoader() {
  if (pageLoader) {
    pageLoader.classList.add("hidden");
  }
}

window.addEventListener("load", () => {
  setTimeout(hidePageLoader, 700);
});

// Fallback in case external images or fonts load slowly.
setTimeout(hidePageLoader, 3000);


/* =========================================
   02. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);
  });

  navItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}


/* =========================================
   03. STICKY NAVIGATION
========================================= */

const siteHeader = document.getElementById("siteHeader");

function updateHeader() {
  if (!siteHeader) return;

  if (window.scrollY > 50) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateHeader, {
  passive: true
});

updateHeader();


/* =========================================
   04. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


/* =========================================
   05. HERO PARALLAX
========================================= */

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");

let ticking = false;

function updateParallax() {

  if (!hero || !heroImage) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroImage.style.transform = "";
    return;
  }

  const heroBottom = hero.getBoundingClientRect().bottom;

  if (heroBottom > 0) {

    const movement = Math.min(window.scrollY * 0.16, 90);

    heroImage.style.transform =
      `translate3d(0, ${movement}px, 0) scale(1.04)`;
  }

  ticking = false;
}

window.addEventListener("scroll", () => {

  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }

}, {
  passive: true
});


/* =========================================
   06. AMBIENT MOUSE LIGHT
========================================= */

const ambientLight = document.querySelector(".ambient-light");

const supportsFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (ambientLight && supportsFinePointer) {

  document.addEventListener("mousemove", (event) => {

    ambientLight.style.left = `${event.clientX}px`;
    ambientLight.style.top = `${event.clientY}px`;

  });

}


/* =========================================
   07. DASHBOARD COUNTERS
========================================= */

const counters = document.querySelectorAll(".counter");

function animateCounter(element) {

  const target = Number(element.dataset.target);

  if (!Number.isFinite(target)) return;

  const duration = 1400;
  const startTime = performance.now();

  function updateCounter(currentTime) {

    const elapsed = currentTime - startTime;

    const progress = Math.min(elapsed / duration, 1);

    // Smooth ease-out effect
    const easedProgress = 1 - Math.pow(1 - progress, 3);

    const currentValue = Math.floor(
      easedProgress * target
    );

    element.textContent = currentValue;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(updateCounter);
}

const counterObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        animateCounter(entry.target);

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.5
  }
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});


/* =========================================
   08. FEATURE CARD TILT
========================================= */

const featureCards = document.querySelectorAll(".feature-card");

if (supportsFinePointer) {

  featureCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * 2;
      const rotateY = ((x - centerX) / centerX) * 2;

      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform = "";

    });

  });

}


/* =========================================
   09. SMOOTH ANCHOR NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    const headerHeight = siteHeader
      ? siteHeader.offsetHeight
      : 0;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth"
    });

    closeMenu();

  });

});


/* =========================================
   10. CURRENT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   11. DASHBOARD DEMO INTERACTIONS
========================================= */

const sideLinks = document.querySelectorAll(".side-link");

sideLinks.forEach((link) => {

  link.addEventListener("click", () => {

    sideLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

  });

});


/* =========================================
   12. REDUCED MOTION SUPPORT
========================================= */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function applyMotionPreference() {

  if (reducedMotion.matches) {

    document.documentElement.classList.add("reduced-motion");

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

  } else {

    document.documentElement.classList.remove("reduced-motion");

  }

}

applyMotionPreference();

if (reducedMotion.addEventListener) {
  reducedMotion.addEventListener("change", applyMotionPreference);
}


/* =========================================
   13. INITIAL PAGE SETUP
========================================= */

document.documentElement.classList.add("js");

updateHeader();

console.log(
  "%cVIREYA",
  "font-size:24px;font-family:Georgia;color:#657B52;font-weight:bold;"
);

console.log(
  "Intelligent restaurant management. Thoughtfully designed."
);