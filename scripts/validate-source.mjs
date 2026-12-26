import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const pages = JSON.parse(
  readFileSync(new URL("../src/data/pages.json", import.meta.url), "utf8"),
);
const ids = new Set(),
  titles = new Set();
let quoteCount = 0;
for (const p of pages) {
  assert.match(p.route, /^\/(?:[a-z0-9-]+\/)*$/);
  assert(
    p.canonical === "https://www.callpreferredplumbing.com" + p.route,
    "Bad canonical " + p.route,
  );
  for (const k of ["title", "description", "h1", "type", "body", "image"])
    assert(
      typeof p[k] === "string" && p[k].length > 0,
      "Missing " + k + " " + p.route,
    );
  assert(!ids.has(p.route), "Duplicate route " + p.route);
  ids.add(p.route);
  assert(!titles.has(p.title), "Duplicate title " + p.title);
  titles.add(p.title);
  const markers = p.body.match(/<!--QUOTE_FORM-->/g) || [];
  assert(markers.length <= 1, "Duplicate estimate form: " + p.route);
  assert(
    !/<form\b/i.test(p.body),
    "Raw form bypassed centralized EstimateForm: " + p.route,
  );
  assert(
    !/<script\b/i.test(p.body),
    "Content must not inject executable scripts: " + p.route,
  );
  quoteCount += markers.length;
}
assert.equal(ids.size, 103);
assert.equal(quoteCount, 56);
console.log(
  "103 unique canonical content records; 56 single centralized quote forms.",
);
