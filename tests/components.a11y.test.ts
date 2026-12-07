/**
 * Automated WCAG / BFSG Accessibility Tests for Real `.astro` Components
 *
 * Renders actual `.astro` components through Astro's Container API
 * (`experimental_AstroContainer`) and audits the resulting DOM via `axe-core`.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */

import { describe, it, afterEach, beforeAll, afterAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import axe from 'axe-core';

import SkipLinks from '../src/accessibility/SkipLinks.astro';
import ScreenReaderOnly from '../src/accessibility/ScreenReaderOnly.astro';
import LiveRegion from '../src/accessibility/LiveRegion.astro';
import BackToTop from '../src/accessibility/BackToTop.astro';
import ThemeToggle from '../src/accessibility/ThemeToggle.astro';
import FontResizer from '../src/accessibility/FontResizer.astro';
import LanguageSwitcher from '../src/accessibility/LanguageSwitcher.astro';
import AriaLiveRegion from '../src/accessibility/AriaLiveRegion.astro';

import ReadingTime from '../src/content/ReadingTime.astro';
import TableOfContents from '../src/content/TableOfContents.astro';

import Contact from '../src/forms/Contact.astro';
import Newsletter from '../src/forms/Newsletter.astro';

import Header from '../src/layout/Header.astro';
import Footer from '../src/layout/Footer.astro';

import CookieManager from '../src/legal/CookieManager.astro';

import AudioPlayer from '../src/media/AudioPlayer.astro';
import LiteYouTubeEmbed from '../src/media/LiteYouTubeEmbed.astro';

import Breadcrumbs from '../src/navigation/Breadcrumbs.astro';
import Pagination from '../src/navigation/Pagination.astro';

import CTASection from '../src/sections/CTASection.astro';
import FAQ from '../src/sections/FAQ.astro';

import SocialShare from '../src/social/SocialShare.astro';

import Alert from '../src/ui/Alert.astro';
import Badge from '../src/ui/Badge.astro';
import Accordion from '../src/ui/Accordion.astro';
import Modal from '../src/ui/Modal.astro';
import Drawer from '../src/ui/Drawer.astro';
import Tabs from '../src/ui/Tabs.astro';
import Toast from '../src/ui/Toast.astro';
import Tooltip from '../src/ui/Tooltip.astro';

let container: AstroContainer;
let domWindow: Window;

beforeAll(async () => {
  domWindow = new Window({ url: 'https://astro.wendermedia.com/' });
  Object.assign(globalThis, {
    window: domWindow,
    document: domWindow.document,
    Node: domWindow.Node,
    Element: domWindow.Element,
    HTMLElement: domWindow.HTMLElement,
    SVGElement: domWindow.SVGElement,
  });
  container = await AstroContainer.create();
});

afterAll(async () => {
  await domWindow.close();
});

afterEach(() => {
  domWindow.document.body.innerHTML = '';
});

async function auditAstroComponent(
  Component: Parameters<AstroContainer['renderToString']>[0],
  options: Parameters<AstroContainer['renderToString']>[1] = {},
) {
  const html = await container.renderToString(Component, options);
  const host = domWindow.document.createElement('div');
  host.innerHTML = html;
  domWindow.document.body.appendChild(host);
  const results = await axe.run(host as unknown as Element, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'],
    },
    rules: {
      // Components are audited as fragments outside a full page document
      region: { enabled: false },
    },
  });
  if (results.violations.length > 0) {
    const details = results.violations
      .map(
        (v) =>
          `${v.impact?.toUpperCase()} - ${v.id}: ${v.description}\n` +
          v.nodes.map((n) => `  - ${n.html}\n    ${n.failureSummary}`).join('\n'),
      )
      .join('\n\n');
    throw new Error(`Accessibility violations found:\n${details}`);
  }
}

describe('Real .astro component accessibility (AstroContainer + axe-core)', () => {
  it('renders SkipLinks without violations', async () => {
    await auditAstroComponent(SkipLinks, {
      props: {
        links: [
          { href: '#main-content', label: 'Zum Inhalt springen' },
          { href: '#navigation', label: 'Zur Navigation' },
        ],
      },
    });
  });

  it('renders ScreenReaderOnly without violations', async () => {
    await auditAstroComponent(ScreenReaderOnly, {
      props: { as: 'span' },
      slots: { default: 'Nur für Screenreader sichtbar' },
    });
  });

  it('renders LiveRegion without violations', async () => {
    await auditAstroComponent(LiveRegion, {
      props: { mode: 'polite', role: 'status' },
      slots: { default: 'Aktualisiert' },
    });
  });

  it('renders BackToTop without violations', async () => {
    await auditAstroComponent(BackToTop, {
      props: { label: 'Nach oben' },
    });
  });

  it('renders ThemeToggle without violations', async () => {
    await auditAstroComponent(ThemeToggle, {
      props: { variant: 'button', size: 'md' },
    });
  });

  it('renders FontResizer without violations', async () => {
    await auditAstroComponent(FontResizer, {
      props: { label: 'Schriftgröße' },
    });
  });

  it('renders LanguageSwitcher without violations', async () => {
    await auditAstroComponent(LanguageSwitcher, {
      props: {
        currentLanguage: 'de',
        mode: 'inline',
        languages: [
          { code: 'de', name: 'German', nativeName: 'Deutsch', href: '/de/' },
          { code: 'en', name: 'English', nativeName: 'English', href: '/en/' },
        ],
      },
    });
  });

  it('renders AriaLiveRegion without violations', async () => {
    await auditAstroComponent(AriaLiveRegion, {
      props: { clearDelay: 1000 },
    });
  });

  it('renders ReadingTime without violations', async () => {
    await auditAstroComponent(ReadingTime, {
      props: {
        content: 'Barrierefreies Webdesign nach WCAG 2.1 AA und BFSG in Deutschland.',
        locale: 'de-DE',
      },
    });
  });

  it('renders TableOfContents without violations', async () => {
    await auditAstroComponent(TableOfContents, {
      props: {
        title: 'Inhaltsverzeichnis',
        headings: [
          { depth: 2, slug: 'einleitung', text: 'Einleitung' },
          { depth: 3, slug: 'details', text: 'Technische Details' },
        ],
      },
    });
  });

  it('renders Contact form without violations', async () => {
    await auditAstroComponent(Contact, {
      props: {
        title: 'Kontakt',
        privacyPolicyUrl: '/datenschutz',
        consentRequired: true,
      },
    });
  });

  it('renders Newsletter form without violations', async () => {
    await auditAstroComponent(Newsletter, {
      props: {
        title: 'Newsletter abonnieren',
        privacyPolicyUrl: '/datenschutz',
        showConsent: true,
      },
    });
  });

  it('renders Header without violations', async () => {
    await auditAstroComponent(Header, {
      props: {
        siteName: 'Wender Media',
        navItems: [
          { label: 'Startseite', href: '/' },
          { label: 'Komponenten', href: '/komponenten' },
        ],
      },
    });
  });

  it('renders Footer without violations', async () => {
    await auditAstroComponent(Footer, {
      props: {
        siteName: 'Wender Media',
        links: [
          { label: 'Impressum', href: '/impressum' },
          { label: 'Datenschutz', href: '/datenschutz' },
        ],
      },
    });
  });

  it('renders CookieManager without violations', async () => {
    await auditAstroComponent(CookieManager, {
      props: {
        title: 'Cookie-Einstellungen',
      },
    });
  });

  it('renders AudioPlayer without violations', async () => {
    await auditAstroComponent(AudioPlayer, {
      props: {
        src: '/audio/sample.mp3',
        title: 'Beispiel-Audio',
        artist: 'Wender Media',
      },
    });
  });

  it('renders LiteYouTubeEmbed without violations', async () => {
    await auditAstroComponent(LiteYouTubeEmbed, {
      props: {
        videoId: 'rH5TrIX9RQg',
        title: 'Barrierefreiheits-Demo',
        requireConsent: true,
      },
    });
  });

  it('renders Breadcrumbs without violations', async () => {
    await auditAstroComponent(Breadcrumbs, {
      props: {
        items: [
          { label: 'Komponenten', href: '/komponenten' },
          { label: 'Navigation', href: '/komponenten/navigation' },
        ],
      },
    });
  });

  it('renders Pagination without violations', async () => {
    await auditAstroComponent(Pagination, {
      props: {
        currentPage: 2,
        totalPages: 5,
        baseUrl: '/blog/page',
      },
    });
  });

  it('renders CTASection without violations', async () => {
    await auditAstroComponent(CTASection, {
      props: { variant: 'centered', background: 'primary' },
      slots: {
        title: 'Jetzt starten',
        description: 'Barrierefreie Komponenten direkt einsetzen.',
        cta: '<a href="/kontakt">Kontakt aufnehmen</a>',
      },
    });
  });

  it('renders FAQ without violations', async () => {
    await auditAstroComponent(FAQ, {
      props: {
        title: 'Häufige Fragen',
        faqs: [
          {
            id: 'q1',
            question: 'Sind die Komponenten barrierefrei?',
            answer: 'Ja, sie orientieren sich an WCAG 2.1 AA und dem BFSG.',
          },
        ],
      },
    });
  });

  it('renders SocialShare without violations', async () => {
    await auditAstroComponent(SocialShare, {
      props: {
        url: 'https://astro.wendermedia.com',
        title: 'Wender Media Astro Components',
      },
    });
  });

  it('renders Alert without violations', async () => {
    await auditAstroComponent(Alert, {
      props: { variant: 'info', title: 'Hinweis', dismissible: true },
      slots: { default: 'Alle Einstellungen wurden gespeichert.' },
    });
  });

  it('renders Badge without violations', async () => {
    await auditAstroComponent(Badge, {
      props: { variant: 'solid', color: 'primary' },
      slots: { default: 'Neu' },
    });
  });

  it('renders Accordion without violations', async () => {
    await auditAstroComponent(Accordion, {
      props: { type: 'single', collapsible: true },
      slots: {
        default:
          '<div class="accordion-item"><button type="button" aria-expanded="false">Frage 1</button><div>Antwort 1</div></div>',
      },
    });
  });

  it('renders Modal without violations', async () => {
    await auditAstroComponent(Modal, {
      props: { id: 'demo-modal', title: 'Bestätigung' },
      slots: { default: '<p>Möchten Sie fortfahren?</p>' },
    });
  });

  it('renders Drawer without violations', async () => {
    await auditAstroComponent(Drawer, {
      props: { id: 'demo-drawer', title: 'Navigation' },
      slots: { default: '<nav aria-label="Seitenleiste"><a href="/">Start</a></nav>' },
    });
  });

  it('renders Tabs without violations', async () => {
    await auditAstroComponent(Tabs, {
      props: { defaultTab: 'tab-1' },
      slots: {
        default:
          '<div role="tablist" aria-label="Optionen"><button role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Tab 1</button></div><div role="tabpanel" id="panel-1" aria-labelledby="tab-1">Inhalt 1</div>',
      },
    });
  });

  it('renders Toast without violations', async () => {
    await auditAstroComponent(Toast, {
      props: { position: 'bottom-right' },
    });
  });

  it('renders Tooltip without violations', async () => {
    await auditAstroComponent(Tooltip, {
      props: { content: 'Hilfetext' },
      slots: { default: '<button type="button">Mehr erfahren</button>' },
    });
  });
});
