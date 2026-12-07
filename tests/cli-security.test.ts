/**
 * Security tests for the CLI project scaffolder.
 * Ensures path traversal / current-directory wipe and shell injection in packageManager are blocked.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { createProject, resolveSafeProjectDir, validatePackageManager } from '../cli/index.js';

describe('CLI path traversal and command injection guards', () => {
  it.each(['', '   ', '.', './', '..', '../outside', 'foo/../../bar', '/tmp/abs-path', 'bad\0name'])(
    'rejects unsafe project name %j before touching filesystem',
    async (badName) => {
      expect(() => resolveSafeProjectDir(badName, '/tmp/workspace')).toThrow();
      await expect(createProject(badName, { force: true, skipInstall: true })).rejects.toThrow();
    }
  );

  it('allows normal relative subdirectory names', () => {
    expect(resolveSafeProjectDir('my-astro-site', '/tmp/workspace')).toBe('/tmp/workspace/my-astro-site');
    expect(resolveSafeProjectDir('apps/my-site', '/tmp/workspace')).toBe('/tmp/workspace/apps/my-site');
  });

  it.each(['npm', 'yarn', 'pnpm'])('accepts allowlisted package manager %s', (pm) => {
    expect(validatePackageManager(pm)).toBe(pm);
  });

  it.each(['bun', 'npm; touch /tmp/pwn', 'yarn && rm -rf /', '$(whoami)'])(
    'rejects non-allowlisted package manager %j',
    (badPm) => {
      expect(() => validatePackageManager(badPm)).toThrow(/Unsupported package manager/);
    }
  );

  it('scaffolds valid Astro 7 + CookieManager files with AA contrast', async () => {
    const tempBase = mkdtempSync(join(tmpdir(), 'wm-cli-scaffold-'));
    const origCwd = process.cwd();
    try {
      process.chdir(tempBase);
      await createProject('demo-app', { template: 'default', skipInstall: true });
      const pkg = JSON.parse(readFileSync(join(tempBase, 'demo-app/package.json'), 'utf8'));
      expect(pkg.dependencies.astro).toBe('^7.3.3');
      expect(pkg.dependencies['@wendermedia/astro-components']).toBe('^4.2.0');

      const config = readFileSync(join(tempBase, 'demo-app/astro.config.mjs'), 'utf8');
      expect(config).not.toContain('additionalData');

      const layout = readFileSync(join(tempBase, 'demo-app/src/layouts/BaseLayout.astro'), 'utf8');
      expect(layout).toContain("from '@wendermedia/astro-components/legal'");
      expect(layout).toContain('<CookieManager');
      expect(layout).not.toContain('CookieConsent');

      const page = readFileSync(join(tempBase, 'demo-app/src/pages/index.astro'), 'utf8');
      expect(page).toContain('#0369a1');
      expect(page).not.toContain('#0ea5e9');
    } finally {
      process.chdir(origCwd);
      rmSync(tempBase, { recursive: true, force: true });
    }
  });
});
