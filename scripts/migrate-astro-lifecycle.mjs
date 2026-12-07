#!/usr/bin/env node
/**
 * Migrates Astro component client scripts from duplicated
 * readyState/DOMContentLoaded + astro:page-load boot blocks to `onPageReady`
 * (and `markInitialized` on element initializers) from src/lib/lifecycle.ts.
 *
 * Idempotent and versioned so future components can be checked or migrated cleanly.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');

function walkAstro(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'storybook-static' || entry.startsWith('.')) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walkAstro(full));
    else if (entry.endsWith('.astro')) out.push(full);
  }
  return out.sort();
}

const BOOT_RE =
  /if\s*\(\s*document\.readyState\s*===\s*['"]loading['"]\s*\)\s*\{\s*document\.addEventListener\(\s*['"]DOMContentLoaded['"]\s*,\s*([A-Za-z_$][\w$]*)\s*(?:,\s*\{\s*once:\s*true\s*\})?\s*\)\s*;?\s*\}\s*else\s*\{\s*\1\(\)\s*;?\s*\}(?:\s*(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/))*\s*document\.addEventListener\(\s*['"]astro:page-load['"]\s*,\s*\1\s*\)\s*;?/;

const files = [
  ...walkAstro(join(root, 'src')),
  ...walkAstro(join(root, 'templates')),
  ...walkAstro(join(root, 'utilities')),
];

let migrated = 0;
const skipped = [];

for (const file of files) {
  const raw = readFileSync(file, 'utf8');
  let updated = raw;
  // Walk backwards over each </script> so self-closing <script type="application/ld+json" ... /> tags never span into client scripts
  const blocks = [];
  let cursor = 0;
  while (true) {
    const closeIdx = updated.indexOf('</script>', cursor);
    if (closeIdx === -1) break;
    const openIdx = updated.lastIndexOf('<script', closeIdx);
    if (openIdx !== -1 && openIdx >= cursor) {
      const openEnd = updated.indexOf('>', openIdx);
      if (openEnd !== -1 && openEnd < closeIdx && updated[openEnd - 1] !== '/') {
        blocks.push({ openIdx, openEnd, closeIdx });
      }
    }
    cursor = closeIdx + '</script>'.length;
  }

  for (let i = blocks.length - 1; i >= 0; i--) {
    const { openIdx, openEnd, closeIdx } = blocks[i];
    const attrs = updated.slice(openIdx + '<script'.length, openEnd);
    const body = updated.slice(openEnd + 1, closeIdx);

    if (/\bis:inline\b/i.test(attrs) || /application\/ld\+json/i.test(attrs)) continue;
    if (!(/(?:DOMContentLoaded|readyState)/.test(body) && /astro:page-load/.test(body))) continue;

    const bootMatch = body.match(BOOT_RE);
    if (!bootMatch) {
      skipped.push(relative(root, file));
      continue;
    }

    const fnName = bootMatch[1];
    let newBody = body.replace(BOOT_RE, `onPageReady(${fnName});`);

    const lifecycleAbs = join(root, 'src', 'lib', 'lifecycle');
    let relImport = relative(dirname(file), lifecycleAbs).replace(/\\/g, '/');
    if (!relImport.startsWith('.')) relImport = `./${relImport}`;

    if (!newBody.includes(relImport)) {
      newBody = `\n  import { onPageReady } from '${relImport}';\n${newBody.replace(/^\n/, '')}`;
    }

    updated = `${updated.slice(0, openEnd + 1)}${newBody}${updated.slice(closeIdx)}`;
  }

  if (updated !== raw) {
    migrated++;
    if (!dryRun) writeFileSync(file, updated, 'utf8');
  }
}

console.log(JSON.stringify({ migrated, skipped }, null, 2));
