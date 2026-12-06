import { isPreviewHost, previewRobotsBody } from "./preview-robots.mjs";

/**
 * Pages Function for the preferred-plumbing-preview project.
 * preview.callpreferredplumbing.com is a crawlable copy of the site.
 * Every other host, including production, is served the static robots.txt.
 */
export async function onRequest(context) {
  const host = new URL(context.request.url).hostname;
  if (isPreviewHost(host)) {
    return new Response(previewRobotsBody(), {
      status: 200,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  }
  return context.env.ASSETS.fetch(context.request);
}
