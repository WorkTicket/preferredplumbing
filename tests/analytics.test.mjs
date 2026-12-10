// Run: node tests/analytics.test.mjs   (needs `npm i jsdom` somewhere on the resolution path)
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/pps-analytics.js"), "utf8");

function boot(url, pre = "") {
  const dom = new JSDOM(`<!doctype html><html><head></head><body><header><a id="h" href="tel:+12082903889">h</a></header>
    <main><a id="b" href="tel:+12082903889">b</a><a id="t" href="sms:+12082903889">Text us</a><form data-pps-form="quote_form"><input id="i" name="name"></form></main>
    <div data-ga-location="sticky_bar"><a id="s" href="tel:+12082903889">s</a></div></body></html>`,
    { url, runScripts: "outside-only", pretendToBeVisual: true, referrer: "https://www.google.com/" });
  if (pre) dom.window.eval(pre);
  dom.window.eval(src);
  return dom.window;
}
const events = (w) => w.dataLayer.filter((a) => a[0] === "event").map((a) => [a[1], a[2]]);

// 1. Production host: loads gtag.js, config sent, tel clicks tracked with locations
let w = boot("https://www.callpreferredplumbing.com/locations/hayden-id/?utm_source=google&utm_medium=organic&utm_campaign=gbp");
assert.ok([...w.document.scripts].some((s) => s.src.includes("googletagmanager.com/gtag/js?id=G-13HBCP9RZB")), "gtag.js injected");
assert.ok(w.dataLayer.some((a) => a[0] === "config" && a[1] === "G-13HBCP9RZB"), "config sent");
for (const id of ["h", "b", "s", "t"]) w.document.getElementById(id).dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
w.document.getElementById("i").dispatchEvent(new w.FocusEvent("focusin", { bubbles: true }));
const ev = events(w);
assert.equal(JSON.stringify(ev.filter((e) => e[0] === "phone_click").map((e) => e[1].link_location)), JSON.stringify(["header", "body", "sticky_bar"]));
assert.equal(JSON.stringify(ev.filter((e) => e[0] === "text_click").map((e) => e[1].link_location)), JSON.stringify(["body"]));
assert.equal(ev.filter((e) => e[0] === "form_start").length, 1);
const attr = w.ppsAttribution();
assert.equal(attr.utm_source, "google"); assert.equal(attr.utm_campaign, "gbp"); assert.equal(attr.landing_page, "/locations/hayden-id/");
w.ppsTrack("generate_lead", { form_id: "quote_form" });
assert.ok(events(w).some((e) => e[0] === "generate_lead"));
// first touch is kept
// 2. localhost / preview: nothing sent
for (const u of ["http://localhost:3000/", "https://preview.callpreferredplumbing.com/", "https://abc.pages.dev/"]) {
  w = boot(u);
  assert.ok(![...w.document.scripts].some((s) => s.src.includes("googletagmanager")), "no gtag on " + u);
  w.document.getElementById("b").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(events(w).length, 0);
}
// 3. internal flag
w = boot("https://www.callpreferredplumbing.com/?internal=1");
assert.ok(![...w.document.scripts].some((s) => s.src.includes("googletagmanager")), "internal=1 disables");
// 4. debug override on localhost
w = boot("http://localhost:3000/?ga_debug=1");
assert.ok([...w.document.scripts].some((s) => s.src.includes("googletagmanager")), "ga_debug enables on localhost");
console.log("analytics tests passed");
