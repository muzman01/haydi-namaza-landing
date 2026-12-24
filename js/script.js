'use strict';

/* ═══════════════════════════════════════════════════
   HAYDI NAMAZA — Landing Page Scripts
   ═══════════════════════════════════════════════════ */

// ── LOADER ──────────────────────────────────────────
const loader = document.getElementById('loader');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    triggerHeroReveal();
  }, 700);
});

document.body.style.overflow = 'hidden';

// ── NAVBAR SCROLL ─────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── MOBILE MENU ───────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── SMOOTH SCROLL ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    const target = href.length > 1 ? document.querySelector(href) : null;
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── REVEAL ON SCROLL ──────────────────────────────────
function triggerHeroReveal() {
  document.querySelectorAll('#hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 120);
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal:not(#hero .reveal)').forEach(el => {
  revealObserver.observe(el);
});

// ── COUNT UP ANIMATION ────────────────────────────────
function formatNumber(n, target) {
  if (target >= 1000000) {
    return (n / 1000000).toFixed(1) + 'M+';
  }
  if (target >= 1000) {
    return Math.round(n).toLocaleString('tr-TR') + '+';
  }
  if (target < 10) {
    return n.toFixed(1);
  }
  return Math.round(n).toString();
}

function animateCount(el) {
  const target = parseFloat(el.dataset.target);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = formatNumber(current, target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = formatNumber(target, target);
  }
  requestAnimationFrame(update);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count[data-target]').forEach(el => {
  countObserver.observe(el);
});

// ── FAQ ACCORDION ─────────────────────────────────────
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(open => {
      open.classList.remove('open');
      open.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) item.classList.add('open');
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

// ── KERVAN SAHNESİ: VAKTE GÖRE GÖRSEL ──────────────────
const scene = document.getElementById('scene');
const sceneTabs = scene.querySelectorAll('.scene-tabs button');

function showTime(time) {
  scene.querySelectorAll('img').forEach(img => img.classList.toggle('on', img.dataset.time === time));
  sceneTabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.time === time)));
}

// Ziyaretçinin saatine göre yaklaşık vakit; sonra düğmelerle değişir.
const hour = new Date().getHours();
showTime(hour < 4 || hour >= 20 ? 'isha' : hour < 9 ? 'fajr' : hour < 15 ? 'dhuhr' : hour < 18 ? 'asr' : 'maghrib');
sceneTabs.forEach(tab => tab.addEventListener('click', () => showTime(tab.dataset.time)));

// ── ACTIVE NAV LINK ───────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbar.offsetHeight - 80;
    if (window.scrollY >= sectionTop) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}, { passive: true });
