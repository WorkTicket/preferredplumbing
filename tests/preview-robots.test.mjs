import assert from "node:assert/strict";
import { isPreviewHost, previewRobotsBody } from "../functions/preview-robots.mjs";

const body = previewRobotsBody();
assert.equal(body.includes("Disallow: /"), true);
assert.equal(body.includes("Sitemap"), false);
assert.equal(body.includes("Host:"), false);
assert.equal(body.includes("Allow:"), false);

assert.equal(isPreviewHost("preview.callpreferredplumbing.com"), true);
assert.equal(isPreviewHost("Preview.callpreferredplumbing.com"), true);
assert.equal(isPreviewHost("www.callpreferredplumbing.com"), false);
assert.equal(isPreviewHost("callpreferredplumbing.com"), false);
assert.equal(isPreviewHost("preferred-plumbing-preview.pages.dev"), false);

console.log("preview robots host check ok");
