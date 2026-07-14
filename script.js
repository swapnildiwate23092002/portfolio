/* =====================================================
   SWAPNIL DIWATE — PORTFOLIO SCRIPT
   ===================================================== */

"use strict";

// ── Element refs ─────────────────────────────────────
const navbar          = document.getElementById("navbar");
const navLinks        = document.querySelectorAll(".nav-link");
const sections        = document.querySelectorAll("section");
const menuToggle      = document.getElementById("menuToggle");
const navLinksContainer = document.getElementById("navLinks");
const themeToggle     = document.getElementById("themeToggle");
const themeIcon       = document.getElementById("themeIcon");
const typingEl        = document.getElementById("typingText");
const contactForm     = document.getElementById("contactForm");
const backToTop       = document.getElementById("backToTop");
const modal           = document.getElementById("projectModal");
const modalBackdrop   = document.getElementById("modalBackdrop");
const modalClose      = document.getElementById("modalClose");
const modalTitle      = document.getElementById("modalTitle");
const modalDesc       = document.getElementById("modalDesc");
const modalTech       = document.getElementById("modalTech");
const modalOutcome    = document.getElementById("modalOutcome");
const toast           = document.getElementById("toast");
const toastMsg        = document.getElementById("toastMsg");

// ── Typing effect ────────────────────────────────────
const phrases = [
  "EMPATHY-DRIVEN · SYSTEM THINKER · CUSTOMER-OBSESSED",
  "Turning raw data into actionable insights",
  "Building automation & reporting pipelines",
  "Exploring ML, Big Data, Cloud & Generative AI"
];

let phraseIdx = 0, charIdx = 0, deleting = false;

function typeEffect() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1400);
      return;
    }
  } else {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeEffect, deleting ? 32 : 52);
}
typeEffect();

// ── Theme toggle ─────────────────────────────────────
const savedTheme = localStorage.getItem("sd-portfolio-theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeIcon.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("sd-portfolio-theme", isLight ? "light" : "dark");
});

// ── Mobile menu ──────────────────────────────────────
menuToggle.addEventListener("click", () => {
  const expanded = navLinksContainer.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", expanded);
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Close menu on outside click
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    navLinksContainer.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// ── Scroll: active nav, back-to-top, parallax ────────
function updateActiveNav() {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) {
      current = sec.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

function updateBackToTop() {
  backToTop.classList.toggle("show", window.scrollY > 500);
}

function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", () => {
  updateActiveNav();
  updateBackToTop();
  updateNavbar();

  const y = window.scrollY;
  document.documentElement.style.setProperty("--hero-left-y",  `${y * -0.028}px`);
  document.documentElement.style.setProperty("--hero-right-y", `${y *  0.018}px`);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── Mouse glow ───────────────────────────────────────
document.addEventListener("pointermove", (e) => {
  document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
  document.documentElement.style.setProperty("--my", `${e.clientY}px`);
}, { passive: true });

// ── Scroll reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ── Project modal ─────────────────────────────────────
function openModal(btn) {
  modalTitle.textContent   = btn.dataset.title;
  modalDesc.textContent    = btn.dataset.desc;
  modalTech.textContent    = btn.dataset.tech;
  modalOutcome.textContent = btn.dataset.outcome;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-btn").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn));
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
});

// ── Tilt effect on project cards ─────────────────────
document.querySelectorAll("[data-tilt]").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width)  - 0.5) *  7;
    card.style.transform = `translateY(-8px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ── Contact form ──────────────────────────────────────
function showToast(message, isError = false) {
  toastMsg.textContent = message;
  toast.style.background = isError
    ? "rgba(248,113,113,0.18)"
    : "rgba(52,211,153,0.18)";
  toast.style.borderColor = isError
    ? "rgba(248,113,113,0.35)"
    : "rgba(52,211,153,0.35)";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.querySelector("span").textContent = "Sending…";

  // Simulate async — connect to EmailJS / FormSpree / backend later
  setTimeout(() => {
    showToast("✓ Message sent! I'll get back to you soon.");
    contactForm.reset();
    btn.disabled = false;
    btn.querySelector("span").textContent = "Send Message";
  }, 1200);
});

// ── Particle canvas ───────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  class Particle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.r = Math.random() * 1.6 + 0.3;
      this.sx = (Math.random() - 0.5) * 0.3;
      this.sy = (Math.random() - 0.5) * 0.3;
      this.a = Math.random() * 0.4 + 0.08;
    }
    update() {
      this.x += this.sx;
      this.y += this.sy;
      if (this.x < 0 || this.x > canvas.width)  this.sx *= -1;
      if (this.y < 0 || this.y > canvas.height)  this.sy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${this.a})`;
      ctx.fill();
    }
  }

  const count = Math.min(80, Math.floor(window.innerWidth / 20));
  const particles = Array.from({ length: count }, () => new Particle());

  // Also draw connection lines
  function drawLines() {
    const dist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < dist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168,85,247,${(1 - d / dist) * 0.12})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  (function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  })();
})();

// ── Init on load ──────────────────────────────────────
(function init() {
  updateActiveNav();
  updateBackToTop();
  updateNavbar();
  document.documentElement.style.setProperty("--hero-left-y",  "0px");
  document.documentElement.style.setProperty("--hero-right-y", "0px");
})();
