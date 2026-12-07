---
"@wendermedia/astro-components": patch
---

Security, privacy, accessibility, lifecycle, and styling hardening across Sprints 1–4:

- Escape JSON-LD `<script type="application/ld+json">` payloads via `serializeJsonLd` across `JsonLD.astro`, layout templates, and SEO utilities; guard `Breadcrumbs.astro` against undefined `Astro.site`.
- Harden CLI project creation (`resolveSafeProjectDir`, `validatePackageManager`, `execFile`) with unit tests and updated Astro 7 scaffold templates.
- Remove inline DOM event handlers (`onclick`/`onsubmit`), ship Netlify security headers + hash-based Storybook CSP + RFC 9116 `/.well-known/security.txt`, and bundle local SVG badges (zero pre-consent third-party requests).
- Unify View Transitions initialization (`onPageReady` / `markInitialized` across 92 components) and GDPR consent (`CookieManager` / `CookieConsent` / `LiteYouTubeEmbed` / `VideoPlayer` / `OpenStreetMap`), and remove external dyslexia font CDN calls.
- Fix all 11 undefined design tokens, bring light/dark semantic CSS and Style Dictionary tokens to WCAG AA (`>= 4.5:1`), ship precompiled standalone `styles.css` + `tailwind.css` for 100% OOTB consumer styling, add WCAG live status regions, reach 0 ESLint warnings, and add a 30-component `AstroContainer` + `axe-core` accessibility suite (`npm run test:a11y`).
