#!/usr/bin/env node
/* global window */
/**
 * Local Playwright verifier for Storybook under the exact netlify.toml headers & CSP.
 * Serves storybook-static over 127.0.0.1 with netlify.toml [[headers]], opens /,
 * /iframe.html?viewMode=docs&id=welcome--docs, and an interactive component story,
 * and asserts 0 securitypolicyviolation events, 0 pageerrors, and non-empty rendered DOM.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const staticDir = join(root, 'storybook-static');
const toml = readFileSync(join(root, 'netlify.toml'), 'utf8');

function parseNetlifyHeaders(raw) {
  const headers = {};
  const section = raw.match(/\[headers\.values\]([\s\S]*?)(?:\n\[|$)/);
  if (!section) throw new Error('Could not find [headers.values] in netlify.toml');
  for (const line of section[1].split('\n')) {
    const m = line.match(/^\s*([A-Za-z0-9-]+)\s*=\s*"([^"]*)"/);
    if (m) headers[m[1]] = m[2];
  }
  return headers;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const edgeHeaders = parseNetlifyHeaders(toml);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = join(staticDir, urlPath === '/' ? 'index.html' : urlPath);
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, 'index.html');
  }
  if (!existsSync(filePath)) {
    res.writeHead(404, edgeHeaders);
    res.end('Not found');
    return;
  }
  const ext = extname(filePath);
  res.writeHead(200, { ...edgeHeaders, 'Content-Type': MIME[ext] || 'application/octet-stream' });
  res.end(readFileSync(filePath));
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const violations = [];
const pageErrors = [];
const consoleErrors = [];

try {
  const page = await browser.newPage();
  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', (e) => {
      window.__cspViolations.push({
        directive: e.violatedDirective,
        effectiveDirective: e.effectiveDirective,
        blockedURI: e.blockedURI,
        sourceFile: e.sourceFile,
        lineNumber: e.lineNumber,
      });
    });
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  // 1. Check root manager + embedded welcome iframe
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const rootViolations = await page.evaluate(() => window.__cspViolations);
  violations.push(...rootViolations.map((v) => ({ url: '/', ...v })));

  const iframeFrame = page.frames().find((f) => f.url().includes('/iframe.html'));
  const iframeUrl = iframeFrame ? iframeFrame.url() : '';
  const iframeText = iframeFrame ? await iframeFrame.locator('body').innerText().catch(() => '') : '';

  // 2. Check Welcome docs iframe directly using the exact docs path from /
  await page.goto(iframeUrl || `${baseUrl}/iframe.html`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const docsText = await page.locator('#storybook-docs').innerText().catch(() => '');
  const docsViolations = await page.evaluate(() => window.__cspViolations);
  violations.push(...docsViolations.map((v) => ({ url: 'welcome-docs', ...v })));

  // 3. Check an interactive story (UI/Accordion)
  await page.goto(`${baseUrl}/iframe.html?viewMode=story&id=ui-accordion--default`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const storyHtml = await page.locator('#storybook-root').innerHTML().catch(() => '');
  const storyViolations = await page.evaluate(() => window.__cspViolations);
  violations.push(...storyViolations.map((v) => ({ url: 'ui-accordion--default', ...v })));

  console.log(JSON.stringify({
    cspViolations: violations,
    pageErrors,
    consoleErrors,
    iframeUrl,
    iframeTextWords: iframeText.split(/\s+/).filter(Boolean).length,
    welcomeDocsWords: docsText.split(/\s+/).filter(Boolean).length,
    storyHtmlLength: storyHtml.length,
  }, null, 2));

  if (violations.length > 0 || pageErrors.length > 0 || consoleErrors.length > 0 || docsText.trim().length < 20 || storyHtml.trim().length < 20) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.close();
}
