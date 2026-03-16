/* MicroHub - Main JS */
'use strict';

// Back to top button
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Animated counters
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 2200;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

// Active nav link based on current URL
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-link-custom, .mega-link, .footer-links a').forEach(link => {
  if (link.href && link.href.includes(currentPath) && currentPath !== '/') {
    link.classList.add('active');
  }
});

// Smooth page transitions
document.querySelectorAll('a[href]:not([href^="#"]):not([href^="mailto"]):not([href^="tel"]):not([target])').forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.hostname === window.location.hostname) {
      e.preventDefault();
      const target = link.href;
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.25s ease';
      setTimeout(() => window.location.href = target, 250);
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.3s ease';
});

// Tab system
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabGroup = btn.closest('[data-tab-group]');
    if (!tabGroup) return;
    const target = btn.dataset.tab;
    tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    tabGroup.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = tabGroup.querySelector(`[data-panel="${target}"]`);
    if (panel) panel.classList.add('active');
  });
});

// Tooltip init
const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
if (typeof bootstrap !== 'undefined' && tooltipEls.length) {
  tooltipEls.forEach(el => new bootstrap.Tooltip(el));
}
