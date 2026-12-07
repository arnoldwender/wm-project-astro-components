/**
 * Tests for Astro View Transitions (<ClientRouter />) lifecycle helper.
 * Covers MPA, initial ClientRouter load, soft navigation (astro:after-swap -> astro:page-load),
 * and markInitialized element idempotency.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
import { describe, expect, it, vi } from 'vitest';
import { markInitialized, onPageReady } from '../src/lib/lifecycle';

describe('onPageReady and markInitialized', () => {
  it('runs once on initial load and ignores duplicate initial astro:page-load', () => {
    const init = vi.fn();
    onPageReady(init);
    expect(init).toHaveBeenCalledTimes(1);

    // ClientRouter initial astro:page-load should NOT fire a second time on same page
    document.dispatchEvent(new Event('astro:page-load'));
    expect(init).toHaveBeenCalledTimes(1);
  });

  it('re-runs after astro:after-swap + astro:page-load soft navigation', () => {
    const init = vi.fn();
    onPageReady(init);
    expect(init).toHaveBeenCalledTimes(1);

    document.dispatchEvent(new Event('astro:after-swap'));
    document.dispatchEvent(new Event('astro:page-load'));
    expect(init).toHaveBeenCalledTimes(2);
  });

  it('markInitialized returns true once per DOM element', () => {
    const el = document.createElement('div');
    expect(markInitialized(el)).toBe(true);
    expect(markInitialized(el)).toBe(false);
    expect(el.dataset.wmInit).toBe('true');
  });
});
