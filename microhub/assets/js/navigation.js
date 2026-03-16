/* MicroHub - Navigation JS */
'use strict';

(function () {
  const navbar = document.querySelector('.navbar-custom');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const megaMenu = document.querySelector('.mega-menu');
  const megaTrigger = document.querySelector('[data-mega]');
  let megaOpen = false;
  let scrollTimer;

  // Navbar scroll effect
  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = requestAnimationFrame(updateNavbar);
  }, { passive: true });
  updateNavbar();

  // Hamburger / mobile menu
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Mega menu toggle
  if (megaTrigger && megaMenu) {
    megaTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      megaOpen = !megaOpen;
      megaMenu.classList.toggle('show', megaOpen);
    });

    megaTrigger.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 768) {
        megaOpen = true;
        megaMenu.classList.add('show');
      }
    });

    const megaWrap = megaTrigger.closest('.nav-item-mega');
    if (megaWrap) {
      megaWrap.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 768) {
          megaOpen = false;
          megaMenu.classList.remove('show');
        }
      });
    }

    megaMenu.addEventListener('mouseleave', () => {
      if (window.innerWidth >= 768) {
        megaOpen = false;
        megaMenu.classList.remove('show');
      }
    });
  }

  // Close mega menu on outside click
  document.addEventListener('click', (e) => {
    if (megaMenu && !megaMenu.contains(e.target) && !megaTrigger?.contains(e.target)) {
      megaOpen = false;
      megaMenu?.classList.remove('show');
    }
  });

  // Simple dropdowns
  document.querySelectorAll('.has-dropdown').forEach(item => {
    const trigger = item.querySelector('.nav-link-custom');
    const dropdown = item.querySelector('.dropdown-custom');
    if (!trigger || !dropdown) return;

    let ddTimer;
    item.addEventListener('mouseenter', () => {
      clearTimeout(ddTimer);
      dropdown.classList.add('show');
    });
    item.addEventListener('mouseleave', () => {
      ddTimer = setTimeout(() => dropdown.classList.remove('show'), 100);
    });
    trigger.addEventListener('click', () => {
      dropdown.classList.toggle('show');
    });
  });

  // Mobile accordion sub-menus
  document.querySelectorAll('.mob-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const sub = toggle.nextElementSibling;
      if (sub) {
        const isOpen = sub.style.maxHeight;
        document.querySelectorAll('.mob-sub').forEach(s => s.style.maxHeight = null);
        document.querySelectorAll('.mob-toggle i').forEach(i => i.style.transform = '');
        if (!isOpen) {
          sub.style.maxHeight = sub.scrollHeight + 'px';
          const icon = toggle.querySelector('i');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      }
    });
  });

  // Escape key closes menus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      megaOpen = false;
      megaMenu?.classList.remove('show');
      mobileMenu?.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
      document.querySelectorAll('.dropdown-custom').forEach(d => d.classList.remove('show'));
    }
  });
})();
