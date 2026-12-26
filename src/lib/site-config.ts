// Build-time mode is deliberately fail-closed. Ordinary preview builds can never
// enable live quote delivery or indexable pages.
export const productionRelease = process.env.PREFERRED_RELEASE === "1";
export const indexable =
  productionRelease || process.env.ASTRO_SEO_AUDIT === "1";
export const siteOrigin = "https://www.callpreferredplumbing.com";
