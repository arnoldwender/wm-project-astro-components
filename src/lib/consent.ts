/**
 * Unified GDPR consent helpers for media and map embeds.
 *
 * Reads the canonical `'cookie-consent'` record managed by CookieManager
 * (`src/legal/CookieManager.astro`) and CookieConsent (`utilities/analytics/CookieConsent.astro`),
 * while keeping backwards-compatible fallback to the legacy `'cookieConsent'` key.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 * @see https://github.com/arnoldwender/wm-project-astro-components
 */

export interface ConsentState {
  necessary?: boolean;
  functional?: boolean;
  preferences?: boolean;
  analytics?: boolean;
  marketing?: boolean;
  media?: boolean;
}

export const CONSENT_STORAGE_KEY = 'cookie-consent';
export const LEGACY_CONSENT_STORAGE_KEY = 'cookieConsent';
export const CONSENT_EVENTS = [
  'cookie-consent-changed',
  'cookie-consent-update',
  'cookieConsentChanged',
] as const;

export function readConsentState(detail?: unknown): ConsentState | null {
  if (detail && typeof detail === 'object') {
    return detail as ConsentState;
  }
  if (typeof localStorage === 'undefined') return null;

  for (const key of [CONSENT_STORAGE_KEY, LEGACY_CONSENT_STORAGE_KEY]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed as ConsentState;
      }
    } catch {
      // Ignore malformed storage entries or unavailable storage
    }
  }
  return null;
}

export function hasMediaConsent(detail?: unknown): boolean {
  const state = readConsentState(detail);
  if (!state) return false;
  return state.marketing === true || state.media === true;
}

export function hasMapConsent(detail?: unknown): boolean {
  const state = readConsentState(detail);
  if (!state) return false;
  return (
    state.marketing === true ||
    state.functional === true ||
    state.preferences === true ||
    state.media === true
  );
}

export function onConsentChange(callback: (state: ConsentState | null) => void): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  const handler = (event: Event) => {
    const detail = (event as CustomEvent).detail;
    callback(readConsentState(detail));
  };
  for (const eventName of CONSENT_EVENTS) {
    window.addEventListener(eventName, handler);
    document.addEventListener(eventName, handler);
  }
  return () => {
    for (const eventName of CONSENT_EVENTS) {
      window.removeEventListener(eventName, handler);
      document.removeEventListener(eventName, handler);
    }
  };
}
