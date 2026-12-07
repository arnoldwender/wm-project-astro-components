# Changesets

WenderMedia Astro Components uses [Changesets](https://github.com/changesets/changesets) to manage versioning and changelog generation.

## Adding a Changeset

When making changes that should be documented in the changelog, run:

```bash
npm run changeset
```

This will prompt you to:

1. Select the type of change (major, minor, patch)
2. Write a summary of your changes

## Change Types

- **major**: Breaking changes that require users to update their code
- **minor**: New features that are backwards compatible
- **patch**: Bug fixes and minor improvements

## Version Conventions

Following [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0 → 2.0.0): Breaking changes
  - Removed or renamed components
  - Changed prop types or required props
  - CSS class name changes
  - Removed exports

- **MINOR** (1.0.0 → 1.1.0): New features
  - New components
  - New optional props
  - New exports
  - New CSS custom properties

- **PATCH** (1.0.0 → 1.0.1): Bug fixes
  - Bug fixes
  - Performance improvements
  - Documentation updates
  - Dependency updates (non-breaking)

## Release Process

There is no release bot: versions are bumped and published by hand.

1. Create changesets for your changes and merge the PRs to `main`.
2. On a release branch, run `GITHUB_TOKEN="$(gh auth token)" npx changeset version`. The changelog generator (`@changesets/changelog-github`) needs the token to link PRs and commits and exits with an error without it.
3. Changesets does not touch the lockfile: run `npm install --package-lock-only --ignore-scripts`.
4. Bump the two places that carry the version by hand, `public/badges/npm.svg` and the `@version` header of `index.ts`, and regenerate the README banners with `npm run banners`. `tests/static-site.test.ts` fails while either of the two still shows the old version.
5. Open a PR (direct pushes to `main` are blocked) and merge it once CI is green.
6. On `main`: `npm run styles:build && npm run tokens:build` (`tokens/dist` ships in the tarball but is not in git), check `npm pack --dry-run`, then `npm publish --access public`.
7. Tag the merge commit: `git tag vX.Y.Z && git push origin vX.Y.Z`.

A freshly published version can take a few minutes to show up in the registry. Do not publish again in the meantime.

## Example Changeset

```markdown
---
"@wendermedia/astro-components": minor
---

Added new VideoPlayer component with GDPR-compliant YouTube and Vimeo integration.

- Privacy-first with consent-based loading
- Supports native HTML5 video
- YouTube via youtube-nocookie.com
- Vimeo with DNT enabled
```
