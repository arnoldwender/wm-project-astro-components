/**
 * @wendermedia/astro-components
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 *
 * Adds missing @copyright headers to templates/utilities Astro files, adds
 * aria-hidden="true" to decorative <svg> elements lacking accessible names,
 * and reports any target="_blank" links missing rel="noopener noreferrer".
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COPYRIGHT_LINE = ' * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT';
const COPYRIGHT_BLOCK = [
  '/**',
  ' * @wendermedia/astro-components',
  COPYRIGHT_LINE,
  ' */',
].join('\n');

const MISSING_COPYRIGHT_FILES = [
  'templates/layouts/BaseLayout.astro',
  'templates/layouts/BlogLayout.astro',
  'templates/layouts/DocsLayout.astro',
  'templates/layouts/EcommerceLayout.astro',
  'templates/layouts/FullWidthLayout.astro',
  'templates/layouts/MinimalLayout.astro',
  'templates/pages/404.astro',
  'templates/pages/500.astro',
  'templates/pages/coming-soon.astro',
  'templates/pages/imprint.astro',
  'templates/pages/maintenance.astro',
  'templates/pages/privacy.astro',
  'templates/view-transitions/BaseLayout.astro',
  'templates/view-transitions/BlogCard.astro',
  'templates/view-transitions/BlogPost.astro',
  'templates/view-transitions/ProductCard.astro',
  'utilities/analytics/CookieConsent.astro',
  'utilities/analytics/GoogleAnalytics.astro',
  'utilities/analytics/Matomo.astro',
  'utilities/analytics/Plausible.astro',
  'utilities/performance/CriticalCSS.astro',
  'utilities/performance/LazyImage.astro',
  'utilities/performance/Partytown.astro',
  'utilities/seo/SEOHead.astro',
  'utilities/seo/SchemaOrg.astro',
];

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

function addCopyrightHeader(filePath) {
  const abs = path.join(ROOT, filePath);
  const src = fs.readFileSync(abs, 'utf8');
  if (src.includes('@copyright')) return false;

  if (src.startsWith('---\n/**\n')) {
    const next = src.replace('---\n/**\n', `---\n/**\n${COPYRIGHT_LINE}\n`);
    fs.writeFileSync(abs, next, 'utf8');
    return true;
  }
  if (src.startsWith('---\n')) {
    const next = src.replace('---\n', `---\n${COPYRIGHT_BLOCK}\n`);
    fs.writeFileSync(abs, next, 'utf8');
    return true;
  }
  fs.writeFileSync(abs, `---\n${COPYRIGHT_BLOCK}\n---\n\n${src}`, 'utf8');
  return true;
}

function addSvgAriaHidden(absPath) {
  const src = fs.readFileSync(absPath, 'utf8');
  let changed = false;
  let count = 0;

  const next = src.replace(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/gi, (full, attrs, inner) => {
    // Skip dynamic JSX expressions or templates where aria-hidden is spread or already present
    if (/aria-hidden\s*=|aria-label\s*=|aria-labelledby\s*=|role\s*=\s*["']img["']|\{\.\.\./i.test(attrs)) {
      return full;
    }
    if (/<title[\s>]/i.test(inner)) {
      return full;
    }
    // Keep opening tag formatting clean
    const trimmed = attrs.trim();
    const updatedAttrs = trimmed.endsWith('/')
      ? ` ${trimmed.slice(0, -1).trimEnd()} aria-hidden="true" /`
      : trimmed
        ? ` ${trimmed} aria-hidden="true"`
        : ' aria-hidden="true"';
    changed = true;
    count += 1;
    return `<svg${updatedAttrs}>${inner}</svg>`;
  });

  if (changed) {
    fs.writeFileSync(absPath, next, 'utf8');
  }
  return count;
}

function checkBlankLinks(absPath) {
  const src = fs.readFileSync(absPath, 'utf8');
  const bad = [];
  const regex = /<a\b([^>]*\btarget\s*=\s*["']_blank["'][^>]*)>/gi;
  let match;
  while ((match = regex.exec(src)) !== null) {
    const attrs = match[1];
    if (!/\brel\s*=/i.test(attrs) || !/noopener/i.test(attrs)) {
      const line = src.slice(0, match.index).split('\n').length;
      bad.push(`${path.relative(ROOT, absPath)}:${line}`);
    }
  }
  return bad;
}

let copyrightUpdated = 0;
for (const file of MISSING_COPYRIGHT_FILES) {
  if (addCopyrightHeader(file)) copyrightUpdated += 1;
}

let svgFilesUpdated = 0;
let svgCountUpdated = 0;
for (const abs of walkFiles(path.join(ROOT, 'src'), ['.astro', '.stories.ts'])) {
  const n = addSvgAriaHidden(abs);
  if (n > 0) {
    svgFilesUpdated += 1;
    svgCountUpdated += n;
  }
}

const badBlankLinks = [];
for (const dir of ['src', 'templates', 'utilities']) {
  for (const abs of walkFiles(path.join(ROOT, dir), ['.astro', '.ts', '.tsx', '.stories.ts'])) {
    badBlankLinks.push(...checkBlankLinks(abs));
  }
}

process.stdout.write(
  JSON.stringify(
    {
      copyrightUpdated,
      svgFilesUpdated,
      svgCountUpdated,
      badBlankLinks,
    },
    null,
    2,
  ) + '\n',
);
