/**
 * Security tests for the CLI project scaffolder.
 * Ensures path traversal / current-directory wipe and shell injection in packageManager are blocked.
 *
 * @copyright 2007-2026 Arnold Wender · Wender Media. License: MIT
 */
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
});
