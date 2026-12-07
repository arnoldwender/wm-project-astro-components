---
version: 4.2
name: "@wendermedia/astro-components"
description: "Public MIT Astro 6 & 7 component library with design tokens, WCAG 2.1 AA accessibility, and GDPR-first media/map embeds."
license: MIT
---

# `@wendermedia/astro-components` — Design System Architecture

## Identity

- **Package:** `@wendermedia/astro-components`
- **Repository:** `arnoldwender/wm-project-astro-components`
- **Showcase:** `https://astro.wendermedia.com`
- **License:** MIT
- **Peer Compatibility:** Astro 6 & 7 (`^6.0.0 || ^7.0.0`), Node `>=22.12.0`
- **Inventory:** 183 components across 18 categories (`src/`) plus layouts, pages, and SEO/analytics utilities

## Design Token Layers

1. **Primitives (`src/design-system/tokens/primitives.css`)**:
   - Raw palette scales (gray, blue, green, amber, red, purple), typography (`--font-family-*`, `--font-size-*`, `--font-line-height-*`), spacing (`--spacing-*`), radii (`--border-radius-*`), shadows (`--shadow-*`), and transitions (`--transition-duration-*`, `--transition-timing-*`).
2. **Semantic Tokens (`src/design-system/tokens/semantic.css`)**:
   - Light mode (`:root`), dark mode (`:root[data-theme="dark"], .dark`), and system dark-mode preference (`@media (prefers-color-scheme: dark)`).
   - Contrast-checked surface, foreground, border, primary, secondary, success, warning, error, info, and focus-ring tokens (`>= 4.5:1` WCAG 2.1 AA for active text pairs).
3. **Component Tokens (`src/design-system/tokens/components.css`)**:
   - Component-level spacing, sizing, elevation, and control variables.
4. **Style Dictionary Output (`tokens/src/` → `tokens/dist/`)**:
   - Generated CSS custom properties, SCSS variables/maps, TypeScript definitions, and JSON tokens via `npm run tokens:build`.

## Engineering & Accessibility Standards

- **Design Tokens First:** Reference CSS custom properties (`var(--color-*)`, `var(--spacing-*)`, `var(--font-size-*)`) rather than hardcoding raw colors or magic numbers.
- **WCAG 2.1 AA & BFSG:** Semantic HTML landmarks, explicit `<button type="...">`, visible focus rings, `4.5:1` minimum contrast for text, `aria-hidden="true"` on decorative icons, and `prefers-reduced-motion: reduce` support.
- **GDPR / DSGVO Privacy by Default:** Zero unconsented external requests; maps and video embeds gate third-party scripts behind `'cookie-consent'` (`CookieManager`).
- **View Transitions Ready:** Interactive component scripts bind idempotently across both standard page loads and Astro `<ClientRouter />` navigations (`astro:page-load`).
