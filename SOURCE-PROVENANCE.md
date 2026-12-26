# Source provenance

This repository's current Astro + Tailwind frontend was restored from the existing production site, not rebuilt from a superseded Next.js checkout.

- Website: https://www.callpreferredplumbing.com/
- Verified production baseline: V4g
- Source restoration commit: `7c54cff2b8cbdfeed633fa2d2ef08d0fb643be55`
- Previous main commit: `4d7dcb15a3a0db0db1190cfae5b70d74c9b7bad9` (history retained)
- Verification: 873/873 static output files matched bytes after a source-only rebuild; 103 canonical content routes, 56 centralized estimate forms, and 367 redirects were retained.
- Stack: Astro, Tailwind, pinned npm dependencies and static Cloudflare hosting. Build locally with `npm ci` then `npm run build:release`. A normal source commit is not a production deployment.

Private evidence includes exact artifact/deployment identifiers, file hashes, test records, and rollback details. Production Worker internals, credentials, build outputs, caches, and private review materials are not part of this public source restoration.
