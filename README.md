# Preferred Plumbing Solutions — Astro website

Editable frontend source for [callpreferredplumbing.com](https://www.callpreferredplumbing.com/), recovered from the current V4g website and verified against its deployed static artifact. Built with Astro and Tailwind. Includes 103 canonical content routes and 367 permanent redirect rules.

## Local development

- Use the Node.js version compatible with the lockfile and installed Astro version (the recovery build was verified with Node 24).
- `npm ci` installs pinned dependencies from the lockfile.
- `npm run dev` starts local development.
- `npm run build` emits a non-indexable, no-send preview in `dist/`.
- `npm run build:release` emits `dist-release/` for offline qualification only; it does not deploy.

## Source architecture

- `src/`: Astro route templates, layouts, content records, components and stylesheet sources.
- `src/data/pages.json`: canonical page records, metadata and content.
- `public/`: active website images, fonts, scripts, static assets and redirect configuration.
- `scripts/` and `tests/`: build, validation, migration and frontend regression checks.
- `licenses/`: asset and font provenance; public assets are the active website bundle, not a general-purpose asset redistribution library.

## Validation

- `npm run check:source` validates content and centralized forms.
- `npm run test:release` runs frontend tests.
- `python scripts/check-artifact.py dist preview` and `python scripts/check-artifact.py dist-release production` validate local builds (`lxml` required).
- `python scripts/check-seo.py dist-release --indexable-audit` and `python scripts/check-migration.py dist-release` check SEO and URL continuity (`lxml` required).

## Release controls

No automatic deployment workflow is configured in this repository. A production release requires separate authorized Cloudflare promotion and strict Lighthouse, accessibility, responsive, privacy/consent, contact routing, crawler access, and rollback validation. The live contact API is a separately managed service; do not deploy or alter its backend from this repository. Production Worker configuration, deploy credentials, internal project settings, and private release evidence are intentionally excluded. See [SOURCE-PROVENANCE.md](SOURCE-PROVENANCE.md) for the verified recovery checkpoint.
