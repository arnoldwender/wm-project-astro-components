/**
 * Unit tests for unified GDPR consent parsing and event propagation.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
import { describe, expect, it } from 'vitest';
import {
  CONSENT_STORAGE_KEY,
  LEGACY_CONSENT_STORAGE_KEY,
  hasMapConsent,
  hasMediaConsent,
  onConsentChange,
  readConsentState,
} from '../src/lib/consent';

describe('unified GDPR consent helpers', () => {
  it('reads canonical cookie-consent storage from CookieManager / CookieConsent', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ necessary: true, functional: true, analytics: false }));
    expect(readConsentState()).toEqual({ necessary: true, functional: true, analytics: false });
    expect(hasMapConsent()).toBe(true);
    expect(hasMediaConsent()).toBe(false);

    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ necessary: true, marketing: true }));
    expect(hasMediaConsent()).toBe(true);
    expect(hasMapConsent()).toBe(true);
  });

  it('falls back to legacy cookieConsent key when canonical key is absent', () => {
    localStorage.setItem(LEGACY_CONSENT_STORAGE_KEY, JSON.stringify({ marketing: true }));
    expect(hasMediaConsent()).toBe(true);
  });

  it('reacts to both cookie-consent-changed and cookie-consent-update events', () => {
    const seen: Array<boolean> = [];
    const unsubscribe = onConsentChange((state) => {
      seen.push(hasMediaConsent(state ?? undefined));
    });

    window.dispatchEvent(new CustomEvent('cookie-consent-changed', { detail: { functional: true, marketing: false } }));
    window.dispatchEvent(new CustomEvent('cookie-consent-update', { detail: { marketing: true } }));

    unsubscribe();
    expect(seen).toEqual([false, true]);
  });
});
