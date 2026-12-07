<p align="center">
  <img src="https://www.wendermedia.com/favicon.svg" alt="WenderMedia Logo" width="64" height="64" />
</p>

<h1 align="center">@wendermedia/astro-components</h1>

<p align="center">
  <strong>183 production-ready, accessible, GDPR-compliant Astro 7 components</strong><br />
  Built by <a href="https://www.wendermedia.com">Wender Media</a> &mdash; Web Agency from Halle (Saale), Germany
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Astro-6%20%7C%207-BC52EE?logo=astro&logoColor=white" alt="Astro 6 | 7" />
  <img src="https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind 4.x" />
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?logo=nodedotjs&logoColor=white" alt="Node 22.12+" />
  <img src="https://img.shields.io/badge/TypeScript-5.x%20%7C%206.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5 or 6" />
  <img src="https://img.shields.io/badge/WCAG_2.1-AA-green" alt="WCAG 2.1 AA" />
  <img src="https://img.shields.io/badge/GDPR-Compliant-green" alt="GDPR Compliant" />
  <img src="https://img.shields.io/badge/Components-183-purple" alt="183 Components" />
</p>

<p align="center">
  <img src="./docs/images/gallery-01-hero.png" alt="183 Astro Components — Live Playbook" width="100%" />
</p>

<p align="center">
  <img src="./docs/images/gallery-03-components.png" alt="18 categories, 183 components" width="49%" />
  <img src="./docs/images/gallery-04-a11y-gdpr.png" alt="WCAG 2.1 AA and GDPR compliance" width="49%" />
</p>

<p align="center">
  <a href="https://astro.wendermedia.com">Live Playbook</a> &bull;
  <a href="#installation">Installation</a> &bull;
  <a href="#quick-start">Quick Start</a> &bull;
  <a href="#components">Components</a> &bull;
  <a href="#design-tokens">Design Tokens</a> &bull;
  <a href="./docs/MIGRATION-2.x-to-3.0.md">Migrate from 2.x</a>
</p>

<p align="center">
  <strong>Interactive component playbook:</strong> <a href="https://astro.wendermedia.com">astro.wendermedia.com</a><br />
  Browse all 183 components with live previews, props, and usage examples (Storybook).
</p>

---

## What's new in 4.0

- **Astro 6 & 7** &mdash; runs on both majors (peer `astro@^6.0.0 || ^7.0.0`). Astro 7 brings the Rust compiler (default & only) and Vite 8; every component compiles clean on both.
- **Tailwind 4** in templates via `@tailwindcss/vite` (`@astrojs/tailwind` was removed because it is EOL on Astro 6).
- **MIT License since 4.2.0** &mdash; versions 3.0.0 to 4.1.2 were released under the Wender Media Source License v1.0 (see [License](#license)).
- **Storybook 10** as the internal documentation runner.
- **Node 22.12+** required.

If you need Astro 4 or 5, pin `@wendermedia/astro-components@2.1.0` &mdash; that release stays on npm.

See [docs/MIGRATION-2.x-to-3.0.md](./docs/MIGRATION-2.x-to-3.0.md) for the full upgrade guide.

---

## Features

- **183 Components** across 18 categories, ready for production
- **WCAG 2.1 AA Compliant** with full accessibility support and BFSG 2025 readiness
- **GDPR/DSGVO Ready** with privacy-first design and consent management
- **TypeScript First** with complete type definitions for all components
- **Design Token System** powered by Style Dictionary for consistent theming
- **Dark Mode Support** via CSS custom properties
- **Zero Third-Party Tracking** by default
- **Astro 6** compatible with `ClientRouter`, Content Layer API, and Tailwind 4
- **Framework Integrations** for React, Vue, Svelte, and Solid
- **WordPress Headless CMS** integration included

## Requirements

- **Astro** 6.0 or higher
- **Node.js** 22.12 or higher
- **TypeScript** 5.x or 6.x (recommended) &mdash; `astro check` is capped at 6.x by `@astrojs/check`

### Optional Peer Dependencies

- `@astrojs/react` &mdash; React island support
- `@astrojs/vue` &mdash; Vue island support
- `@astrojs/svelte` &mdash; Svelte island support
- `@astrojs/solid-js` &mdash; Solid island support
- `@tailwindcss/vite` + `tailwindcss@^4` &mdash; styling for the templates
- `GSAP` &mdash; Hero animations
- `@justinribeiro/lite-youtube` &mdash; lazy-loaded YouTube embeds, imported on click by `LiteYouTubeEmbed` (`VideoPlayer` does not need it &mdash; it ships its own consent-gated `youtube-nocookie.com` embed)

## Installation

```bash
npm install @wendermedia/astro-components
```

Make sure your project already has Astro 6 or 7 installed:

```bash
npm install astro@^7   # or astro@^6 — the package supports both
```

Or install the components package directly from GitHub:

```bash
npm install git+https://github.com/arnoldwender/wm-project-astro-components.git
```

> **Upgrading from 3.x?** Read [docs/MIGRATION-3.x-to-4.0.md](./docs/MIGRATION-3.x-to-4.0.md) &mdash; it covers Astro 7, the `^6 || ^7` peer range, and the `gsap` optional peer. Coming from 2.x? See [docs/MIGRATION-2.x-to-3.0.md](./docs/MIGRATION-2.x-to-3.0.md) first.

### CLI Scaffolding

```bash
# Create a new project with pre-configured templates
npx @wendermedia/astro-components create my-project

# With a specific template
npx @wendermedia/astro-components create my-shop --template=ecommerce

# List available templates
npx @wendermedia/astro-components list
```

#### Available Templates

| Template | Description |
|----------|-------------|
| `default` | Full-featured with all components |
| `minimal` | Lightweight with core components |
| `ecommerce` | Optimized for online shops |
| `blog` | Content-focused with SEO |
| `landing` | Single-page marketing sites |

## Quick Start

```astro
---
import { SEO } from '@wendermedia/astro-components/seo';
import { Header, Footer } from '@wendermedia/astro-components/layout';
import { CookieManager } from '@wendermedia/astro-components/legal';
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <SEO
      title="My Site"
      description="Built with @wendermedia/astro-components"
      siteName="My Site"
    />
  </head>
  <body>
    <Header
      navItems={[
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
      ]}
      siteName="My Site"
    />

    <main>
      <slot />
    </main>

    <Footer siteName="My Site" />
    <CookieManager />
  </body>
</html>
```

## Components

### Overview (18 Categories, 183 Components)

| Category | Components | Import Path |
|----------|-----------|-------------|
| **Layout** | Header, Footer, Container, Grid, Section | `@wendermedia/astro-components/layout` |
| **Layouts** | Bento, Magazine, Dashboard, Portfolio, Newspaper, Split, Landing, Article, Docs, HeroLayout, ProductGrid | `@wendermedia/astro-components/layouts` |
| **SEO** | SEOHead, SchemaOrg/JsonLD, OpenGraph, TwitterCard, Canonical, RichSnippets, HreflangTags, Breadcrumbs | `@wendermedia/astro-components/seo` |
| **Accessibility** | SkipLinks, FontResizer, ThemeToggle, BackToTop, FocusTrap, LanguageSwitcher, TextToSpeech, ScreenReaderOnly, LiveRegion, ReducedMotion, AccessibilityToolbar | `@wendermedia/astro-components/accessibility` |
| **Legal** | CookieManager | `@wendermedia/astro-components/legal` |
| **Navigation** | Breadcrumbs, Pagination, MobileNav, Sidebar | `@wendermedia/astro-components/navigation` |
| **UI** | Accordion, Alert, Avatar, Badge, CommandPalette, Drawer, Dropdown, Modal, NewsTicker, Progress, Skeleton, Tabs, Toast, Tooltip | `@wendermedia/astro-components/ui` |
| **Sections** | Hero, CTA, Pricing, Team, Testimonials, FAQ, Features, Stats, Blog, Gallery, Contact, Timeline, Awards, Careers, CaseStudy, Comparison, Integrations, LogoCloud, Maintenance, Newsletter, Search, Video, and more | `@wendermedia/astro-components/sections` |
| **E-commerce** | Cart, ProductCard, ProductQuickView, Wishlist, AddToCartButton | `@wendermedia/astro-components/ecommerce` |
| **Forms** | ContactForm, Contact, Newsletter | `@wendermedia/astro-components/forms` |
| **Media** | VideoPlayer (YouTube/Vimeo/native), AudioPlayer, ImageGallery | `@wendermedia/astro-components/media` |
| **Maps** | GoogleMap (GDPR), OpenStreetMap | `@wendermedia/astro-components/maps` |
| **Gallery** | BeforeAfter (image comparison slider) | `@wendermedia/astro-components/gallery` |
| **Images** | OptimizedImage | `@wendermedia/astro-components/images` |
| **Products** | ProductCard (affiliate) | `@wendermedia/astro-components/products` |
| **Social** | SocialShare, SocialFollow | `@wendermedia/astro-components/social` |
| **Content** | ReadingProgress, ShareBar, TableOfContents | `@wendermedia/astro-components/content` |
| **Design System** | DesignSystemProvider, tokens, base styles, utilities | `@wendermedia/astro-components/design-system` |

### Component Examples

#### GDPR-Compliant Video Player

```astro
---
import { VideoPlayer } from '@wendermedia/astro-components/media';
---

<!-- YouTube with consent gate -->
<VideoPlayer
  provider="youtube"
  videoId="dQw4w9WgXcQ"
  title="Video Title"
  requireConsent={true}
  consentMessage="By playing, you agree to data processing by YouTube."
/>

<!-- Self-hosted video -->
<VideoPlayer
  src="/videos/intro.mp4"
  poster="/images/poster.jpg"
  controls={true}
/>
```

#### E-commerce Cart

```astro
---
import { Cart, ProductCard } from '@wendermedia/astro-components/ecommerce';
---

<ProductCard
  id="prod-001"
  name="Premium Headphones"
  price={149.99}
  image="/headphones.jpg"
  showWishlist={true}
  showQuickView={true}
/>

<Cart currency="EUR" locale="de-DE" checkoutUrl="/checkout" />
```

#### Breadcrumbs with Schema.org

```astro
---
import { Breadcrumbs } from '@wendermedia/astro-components/navigation';
---

<Breadcrumbs
  items={[
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Headphones', url: '/products/headphones' },
  ]}
  showSchema={true}
/>
```

#### Cookie Manager (GDPR)

```astro
---
import { CookieManager } from '@wendermedia/astro-components/legal';
---

<CookieManager
  privacyUrl="/datenschutz"
  imprintUrl="/impressum"
  position="bottom-left"
/>
```

## Design Tokens

Centralized design system powered by [Style Dictionary](https://amzn.github.io/style-dictionary/):

```bash
npm run tokens:build
```

### Using Tokens

Components automatically bundle the compiled utility and token stylesheet out of the box — no Tailwind configuration is required in your project. If you want to customize tokens or integrate with Tailwind CSS v4 directly:

```css
/* Optional: standalone token + utility bundle */
@import '@wendermedia/astro-components/styles.css';

/* Optional: Tailwind v4 @theme inline mapping + @source */
@import '@wendermedia/astro-components/tailwind.css';

/* Or CSS Custom Properties from Style Dictionary */
@import '@wendermedia/astro-components/tokens/dist/tokens.css';

.button {
  background: var(--color-brand-primary);
  padding: var(--spacing-4) var(--spacing-8);
  border-radius: var(--border-radius-lg);
}
```

```typescript
// JavaScript / TypeScript
import { tokens } from '@wendermedia/astro-components/tokens';

const primaryColor = tokens.color.brand.primary.value;
```

```scss
// SCSS
@use '@wendermedia/astro-components/tokens/dist/tokens';

.button {
  background: tokens.$color-brand-primary;
}
```

## Testing

```bash
# Unit tests
npm run test

# With coverage
npm run test:coverage

# Accessibility tests (axe-core)
npm run test:a11y
```

### Testing Utilities

```typescript
import {
  runA11yAudit,
  expectNoA11yViolations,
} from '@wendermedia/astro-components/testing';

describe('MyComponent', () => {
  it('has no accessibility violations', async () => {
    const element = document.querySelector('.my-component');
    await expectNoA11yViolations(element);
  });
});
```

## Storybook

Browse all 183 components interactively at **[astro.wendermedia.com](https://astro.wendermedia.com)**.

Run locally:

```bash
npm run storybook        # Start dev server on port 6006
npm run build-storybook  # Build static site
```

The playbook also serves [`/llms.txt`](https://astro.wendermedia.com/llms.txt), a short Markdown summary of the
library for AI search engines (ChatGPT, Perplexity, Claude and others). It lives in `public/llms.txt` — Storybook
copies `public/` to the site root — and `tests/llms-txt.test.ts` fails when the component or category counts it
states drift from `src/`.

Next to it, `public/` holds the legal notice as a page of its own ([`/impressum.html`](https://astro.wendermedia.com/impressum.html),
the text of `src/Legal.mdx`), `robots.txt` and `sitemap.xml`. After `npm run build-storybook`, the site build runs
`node scripts/storybook-static-landing.mjs`, which writes a title, description, canonical URL, the publisher entity
and a `<noscript>` summary with a link to the legal page into `storybook-static/index.html` (it stops the build if
the Storybook shell is not the expected one). `tests/static-site.test.ts` keeps these files, `src/Legal.mdx` and the
counts on the Welcome page in step with `src/`.

## WordPress Integration

Connect to WordPress as a headless CMS:

```typescript
import {
  createWordPressClient,
  fetchPosts,
  fetchMenus,
} from '@wendermedia/astro-components/integrations/wordpress';

const wp = createWordPressClient({
  url: 'https://your-wordpress-site.com',
});

const posts = await fetchPosts(wp, { perPage: 10 });
const menu = await fetchMenus(wp);
```

See the [WordPress Integration Guide](./integrations/wordpress/README.md) for full documentation.

## Project Structure

```
@wendermedia/astro-components/
  src/
    accessibility/     # A11y components
    content/           # Content components
    design-system/     # Base styles & tokens
    ecommerce/         # E-commerce components
    forms/             # Form components
    gallery/           # Gallery components
    images/            # Image optimization
    layout/            # Layout components
    layouts/           # Page layout templates
    maps/              # Map components
    media/             # Media players
    navigation/        # Navigation components
    products/          # Product display
    sections/          # Section templates
    seo/               # SEO components
    social/            # Social components
    ui/                # UI primitives
  integrations/        # Framework integrations (React, Vue, Svelte, Solid, WordPress)
  tokens/              # Design tokens (Style Dictionary)
  testing/             # Test utilities
  cli/                 # CLI scaffolding tool
  templates/           # Project templates (Astro 6 + Tailwind 4)
  bundles/             # Pre-configured project bundles (blog, corporate, ecommerce, ...)
  docs/                # Documentation
```

## Browser Support

- Chrome / Edge 90+
- Firefox 90+
- Safari 14+
- iOS Safari / Chrome Android

## Contributing

We welcome contributions. Please read our [Contributing Guide](./CONTRIBUTING.md) before submitting a Pull Request.

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Make your changes following the [coding standards](./CONTRIBUTING.md#coding-standards)
4. Run tests: `npm run test`
5. Add a changeset: `npm run changeset`
6. Submit a Pull Request

By submitting a Contribution you agree to license it under the [MIT License](./LICENSE).

Please also review our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Versioning

We use [Changesets](https://github.com/changesets/changesets) for version management:

```bash
npm run changeset       # Add a changeset
npm run version         # Update versions
npm run release         # Publish release
```

See [CHANGELOG.md](./CHANGELOG.md) for release history.

## Author

**Arnold Wender**

- Website: [arnoldwender.com](https://arnoldwender.com)
- Agency: [Wender Media](https://www.wendermedia.com) &mdash; Web Agency, Halle (Saale), Germany
- GitHub: [@arnoldwender](https://github.com/arnoldwender)
- Twitter/X: [@arnoldwender](https://x.com/arnoldwender)
- LinkedIn: [arnoldwender](https://linkedin.com/in/arnoldwender)

## License

This project is licensed under the [MIT License](./LICENSE) (SPDX: `MIT`).

Copyright (c) 2007-2026 Arnold Wender · [Wender Media](https://www.wendermedia.com).

Use it, modify it and ship it in commercial and non-commercial projects. The one condition: keep the copyright notice and the license text in copies of the code.

| Versions | License |
|----------|---------|
| 1.0.0 &ndash; 2.1.0 | MIT |
| 3.0.0 &ndash; 4.1.2 | Wender Media Source License v1.0 |
| 4.2.0 and later | MIT |

Every published version keeps the license it was released under. The record of the change is in [CONTRIBUTOR-REPORT.md](./CONTRIBUTOR-REPORT.md) and [NOTICE](./NOTICE). The names "Wender Media" and "Arnold Wender" and the `@wendermedia` scope are not covered by the license (see the trademark notice in [NOTICE](./NOTICE)).

### Attribution (Recommended)

Beyond keeping the copyright notice in copies of the code, attribution is **not required**, but it is appreciated. If you build with this library, consider including the badge below in your README:

```markdown
[![Built with @wendermedia/astro-components](https://img.shields.io/badge/built%20with-wendermedia-blue)](https://github.com/arnoldwender/wm-project-astro-components)
```

Renders as: [![Built with @wendermedia/astro-components](https://img.shields.io/badge/built%20with-wendermedia-blue)](https://github.com/arnoldwender/wm-project-astro-components)

Or simply mention "Components by [Wender Media](https://www.wendermedia.com)" in your project credits.

---

<p align="center">
  Made with care by <a href="https://www.wendermedia.com">Wender Media</a> in Halle (Saale), Germany
</p>

---

## Disclaimer

If you are a racist, fascist, or extremist of any kind or have another kind of mental disability that makes you discriminate against other human beings &mdash; please don't use my software.
