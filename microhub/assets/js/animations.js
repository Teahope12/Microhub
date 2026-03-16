/* MicroHub - Animations JS */
'use strict';

// Typewriter effect
function initTypewriter(el, words, speed = 90, pause = 1800) {
  if (!el) return;
  let wordIdx = 0, charIdx = 0, isDeleting = false;

  function tick() {
    const word = words[wordIdx];
    if (isDeleting) {
      el.textContent = word.substring(0, --charIdx);
    } else {
      el.textContent = word.substring(0, ++charIdx);
    }

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIdx === word.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

// Initialize typewriter on load
window.addEventListener('DOMContentLoaded', () => {
  const tw = document.getElementById('typewriter-text');
  if (tw) {
    initTypewriter(tw, [
      'Smart Software Solutions',
      'Secure IT Infrastructure',
      'Premium Hardware Supply',
      'Cloud-Ready ERP Systems',
      'End-to-End Tech Support'
    ]);
  }
});

// Parallax subtle effect for hero
window.addEventListener('scroll', () => {
  const heroEl = document.querySelector('.hero-parallax');
  if (heroEl && window.scrollY < window.innerHeight) {
    heroEl.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

// Stagger reveal with custom delays via data attr
document.querySelectorAll('[data-delay]').forEach(el => {
  el.style.transitionDelay = el.dataset.delay + 'ms';
});
