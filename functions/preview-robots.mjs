/** Preview custom domain only. Production hosts keep the static robots.txt. */
export const PREVIEW_HOST = "preview.callpreferredplumbing.com";

export function isPreviewHost(hostname) {
  return hostname.toLowerCase().replace(/\.$/, "") === PREVIEW_HOST;
}

/** Disallow the whole preview host. No Sitemap line, so it does not advertise the preview sitemap. */
export function previewRobotsBody() {
  return "User-agent: *\nDisallow: /\n";
}
