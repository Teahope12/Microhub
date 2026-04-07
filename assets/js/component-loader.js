/* MicroHub - Fragment Loader */
'use strict';

(function () {
  async function loadFragment(container) {
    const fragmentPath = container.dataset.include;
    if (!fragmentPath) return;

    try {
      const response = await fetch(fragmentPath);
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      container.innerHTML = await response.text();
      container.dataset.includeLoaded = 'true';
    } catch (error) {
      console.error(`Failed to load fragment: ${fragmentPath}`, error);
      container.dataset.includeError = 'true';
    }
  }

  async function initFragments() {
    const containers = Array.from(document.querySelectorAll('[data-include]'));
    if (!containers.length) {
      document.dispatchEvent(new CustomEvent('microhub:fragments-loaded'));
      return;
    }

    await Promise.all(containers.map(loadFragment));
    document.dispatchEvent(new CustomEvent('microhub:fragments-loaded'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFragments, { once: true });
  } else {
    initFragments();
  }
})();
