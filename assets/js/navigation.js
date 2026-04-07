/* MicroHub - Navigation JS */
'use strict';

(function () {
  function initNavigation() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar || navbar.dataset.navigationReady === 'true') return;

    navbar.dataset.navigationReady = 'true';

    const hamburger = document.querySelector('#hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const megaMenu = document.querySelector('.mega-menu');
    const megaTrigger = document.querySelector('[data-mega]');
    const megaChevron = document.querySelector('#mega-chevron');

    let megaOpen = false;
    let scrollTimer;
    let megaCloseTimer;

    function updateNavbar() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
      syncMegaMenuPosition();
    }

    function setMegaMenuState(isOpen) {
      megaOpen = isOpen;
      megaMenu?.classList.toggle('show', isOpen);
      if (megaChevron) megaChevron.style.transform = isOpen ? 'rotate(180deg)' : '';
    }

    function syncMegaMenuPosition() {
      if (!megaMenu || window.innerWidth < 992) {
        if (megaMenu) megaMenu.style.top = '';
        return;
      }

      const hoverOverlap = 18;
      const navbarBottom = navbar.getBoundingClientRect().bottom;
      megaMenu.style.top = `${Math.round(navbarBottom - hoverOverlap)}px`;
    }

    function openMegaMenu() {
      clearTimeout(megaCloseTimer);
      syncMegaMenuPosition();
      setMegaMenuState(true);
    }

    function scheduleMegaMenuClose() {
      clearTimeout(megaCloseTimer);
      megaCloseTimer = setTimeout(() => setMegaMenuState(false), 160);
    }

    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = requestAnimationFrame(updateNavbar);
    }, { passive: true });
    window.addEventListener('resize', syncMegaMenuPosition);
    updateNavbar();

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
    }

    document.querySelectorAll('.mobile-menu a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu?.classList.remove('open');
        hamburger?.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    if (megaTrigger && megaMenu) {
      megaTrigger.addEventListener('click', (event) => {
        event.stopPropagation();
        clearTimeout(megaCloseTimer);
        syncMegaMenuPosition();
        setMegaMenuState(!megaOpen);
      });

      megaTrigger.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 992) openMegaMenu();
      });

      const megaWrap = megaTrigger.closest('.nav-item-mega');
      if (megaWrap) {
        megaWrap.addEventListener('mouseleave', () => {
          if (window.innerWidth >= 992) scheduleMegaMenuClose();
        });
      }

      megaMenu.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 992) openMegaMenu();
      });

      megaMenu.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 992) scheduleMegaMenuClose();
      });
    }

    document.addEventListener('click', (event) => {
      if (megaMenu && !megaMenu.contains(event.target) && !megaTrigger?.contains(event.target)) {
        clearTimeout(megaCloseTimer);
        setMegaMenuState(false);
      }
    });

    document.querySelectorAll('.has-dropdown').forEach((item) => {
      const trigger = item.querySelector('.nav-link-custom');
      const dropdown = item.querySelector('.dropdown-custom');
      if (!trigger || !dropdown) return;

      let dropdownTimer;
      item.addEventListener('mouseenter', () => {
        clearTimeout(dropdownTimer);
        dropdown.classList.add('show');
      });
      item.addEventListener('mouseleave', () => {
        dropdownTimer = setTimeout(() => dropdown.classList.remove('show'), 120);
      });
      trigger.addEventListener('click', () => {
        dropdown.classList.toggle('show');
      });
    });

    document.querySelectorAll('.mob-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const sub = toggle.nextElementSibling;
        if (!sub) return;

        const isOpen = sub.style.maxHeight && sub.style.maxHeight !== '0px';
        document.querySelectorAll('.mob-sub').forEach((section) => { section.style.maxHeight = '0px'; });
        document.querySelectorAll('.mob-toggle i.bi-chevron-down').forEach((icon) => { icon.style.transform = ''; });

        if (!isOpen) {
          sub.style.maxHeight = `${sub.scrollHeight + 400}px`;
          const icon = toggle.querySelector('i.bi-chevron-down');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    });

    [
      { toggleId: 'mob-software-toggle', bodyId: 'mob-software-body' },
      { toggleId: 'mob-services-toggle', bodyId: 'mob-services-body' },
      { toggleId: 'mob-hardware-toggle', bodyId: 'mob-hardware-body' },
    ].forEach(({ toggleId, bodyId }, _index, items) => {
      const toggleBtn = document.querySelector(`#${toggleId}`);
      const body = document.querySelector(`#${bodyId}`);
      if (!toggleBtn || !body) return;

      toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.classList.contains('expanded');

        items.forEach(({ toggleId: currentToggleId, bodyId: currentBodyId }) => {
          const currentToggle = document.querySelector(`#${currentToggleId}`);
          const currentBody = document.querySelector(`#${currentBodyId}`);
          if (currentToggle && currentBody) {
            currentToggle.classList.remove('expanded');
            currentBody.style.maxHeight = '0px';
          }
        });

        if (!isOpen) {
          toggleBtn.classList.add('expanded');
          body.style.maxHeight = `${body.scrollHeight}px`;

          const parentSub = document.querySelector('#mob-whatwedo-sub');
          if (parentSub) {
            parentSub.style.maxHeight = `${parentSub.scrollHeight + body.scrollHeight + 400}px`;
          }
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;

      megaOpen = false;
      megaMenu?.classList.remove('show');
      mobileMenu?.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
      document.querySelectorAll('.dropdown-custom').forEach((dropdown) => dropdown.classList.remove('show'));
      if (megaChevron) megaChevron.style.transform = '';
    });
  }

  function boot() {
    initNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  document.addEventListener('microhub:fragments-loaded', boot);
})();
