# Preferred Plumbing Solutions — Astro website

Editable current website front-end source (Astro + Tailwind), recovered and compared to the live V4g artifact. 103 canonical content routes and 367 permanent redirect rules. This repository intentionally contains no production Worker implementation, deploy credentials, internal project settings or automatic deployment workflow.

## Local development

- `npm ci` installs pinned dependencies.
- `npm run dev` starts local development.
- `npm run build` emits a non-indexable, no-send preview in `dist/`.
- `npm run build:release` emits `dist-release/` for offline qualification only; it does not deploy.
- `npm run check:source` validates content and centralized forms.
- `npm run test:release` runs frontend tests; backend compatibility fixtures and private release evidence are retained outside this public repository.
- `python scripts/check-artifact.py dist preview` and `python scripts/check-artifact.py dist-release production` validate local builds (`lxml` required).
- `python scripts/check-seo.py dist-release --indexable-audit` and `python scripts/check-migration.py dist-release` check SEO and URL continuity (`lxml` required).

The customer-facing contact API is an existing separately managed service. Do not deploy or alter the backend from this repository. Public assets are the active website bundle, not a general-purpose redistribution library. See `licenses/README.md` for third-party terms and provenance.
