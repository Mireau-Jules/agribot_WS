// ====== Helper ======
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// ====== Mobile Menu ======
const burger = $('.burger');
const mobileMenu = $('.mobile-menu');

function toggleMenu() {
  const isOpen = burger.classList.toggle('active'); // animate burger
  mobileMenu.classList.toggle('active', isOpen);    // show/hide menu
  burger.setAttribute('aria-expanded', isOpen);

  if (isOpen) {
    const firstLink = mobileMenu.querySelector('a');
    if (firstLink) firstLink.focus();
  }
}

// Burger click
burger.addEventListener('click', toggleMenu);

// Close menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !burger.contains(e.target)) {
    mobileMenu.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// ====== Scroll Reveal ======
const revealElements = $$('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 150;

  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - revealPoint) el.classList.add('visible');
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  revealOnScroll();
  setCurrentYear();
  initQRCode();
});

// ====== Current Year ======
function setCurrentYear() {
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ====== QR Code Generation ======
// function initQRCode() {
//   if (window.QRCode) return renderQR();

//   const existing = document.querySelector('script[src*="qrcode.min.js"]');
//   if (existing) {
//     existing.addEventListener('load', renderQR);
//     return;
//   }

//   const script = document.createElement('script');
//   script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
//   script.onload = renderQR;
//   document.body.appendChild(script);
// }

// function renderQR() {
//   const qrContainer = $('#qr');
//   if (!qrContainer) return;
//   qrContainer.innerHTML = '';

//   try {
//     new QRCode(qrContainer, {
//       text: window.location.href,
//       width: 180,
//       height: 180,
//       colorDark: "#0f1e16",
//       colorLight: "#ffffff",
//       correctLevel: QRCode.CorrectLevel.H
//     });
//   } catch {
//     qrContainer.textContent = window.location.href;
//   }
// }

// ====== Smooth Scroll ======
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href === '#' || href === '#!') return;

  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Close mobile menu if open
    if (mobileMenu.classList.contains('active')) {
      mobileMenu.classList.remove('active');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    }
  }
});
