/**
 * Shared Astro View Transitions (<ClientRouter />) lifecycle helpers.
 *
 * Ensures component scripts initialize reliably on standard multi-page loads,
 * initial `<ClientRouter />` loads, and dynamic/soft navigations (`astro:page-load`),
 * without firing twice for the same document state.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 * @see https://github.com/arnoldwender/wm-project-astro-components
 */

/**
 * Marks a DOM element as initialized once under a given dataset key.
 * Returns true if this is the first initialization; false if already initialized.
 */
export function markInitialized(el: Element, key = 'wmInit'): boolean {
  const htmlEl = el as HTMLElement;
  if (htmlEl.dataset[key] === 'true') return false;
  htmlEl.dataset[key] = 'true';
  return true;
}

/**
 * Registers a component initializer for both initial load and Astro View
 * Transitions (`astro:page-load`), deduplicating within each page lifecycle
 * (resetting only on `astro:after-swap`).
 */
export function onPageReady(initFn: () => void): void {
  if (typeof document === 'undefined') return;

  let ranForCurrentPage = false;
  const runOncePerPage = () => {
    if (ranForCurrentPage) return;
    ranForCurrentPage = true;
    initFn();
  };

  document.addEventListener('astro:after-swap', () => {
    ranForCurrentPage = false;
  });

  document.addEventListener('astro:page-load', runOncePerPage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runOncePerPage, { once: true });
  } else {
    runOncePerPage();
  }
}
