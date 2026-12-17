// Run: node tests/analytics.test.mjs   (needs `npm i jsdom` somewhere on the resolution path)
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const src = fs.readFileSync(
  path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../public/pps-analytics.js",
  ),
  "utf8",
);

function boot(url, pre = "") {
  const dom = new JSDOM(
    `<!doctype html><html><head></head><body><header><a id="h" href="tel:+12082903889">h</a></header>
    <main><a id="b" href="tel:+12082903889">b</a><a id="t" href="sms:+12082903889">Text us</a><form data-pps-form="quote_form"><input id="i" name="name"></form></main>
    <div data-ga-location="sticky_bar"><a id="s" href="tel:+12082903889">s</a></div></body></html>`,
    {
      url,
      runScripts: "outside-only",
      pretendToBeVisual: true,
      referrer: "https://www.google.com/",
    },
  );
  if (pre) dom.window.eval(pre);
  dom.window.eval(src);
  return dom.window;
}
const events = (w) =>
  w.dataLayer.filter((a) => a[0] === "event").map((a) => [a[1], a[2]]);

// 1. Production host: loads gtag.js, config sent, tel clicks tracked with locations
let w = boot(
  "https://www.callpreferredplumbing.com/locations/hayden-id/?utm_source=google&utm_medium=organic&utm_campaign=gbp",
);
assert.ok(
  [...w.document.scripts].some((s) =>
    s.src.includes("googletagmanager.com/gtag/js?id=G-13HBCP9RZB"),
  ),
  "gtag.js injected",
);
assert.ok(
  w.dataLayer.some((a) => a[0] === "config" && a[1] === "G-13HBCP9RZB"),
  "config sent",
);
for (const id of ["h", "b", "s", "t"])
  w.document
    .getElementById(id)
    .dispatchEvent(
      new w.MouseEvent("click", { bubbles: true, cancelable: true }),
    );
w.document
  .getElementById("i")
  .dispatchEvent(new w.FocusEvent("focusin", { bubbles: true }));
const ev = events(w);
assert.equal(
  JSON.stringify(
    ev.filter((e) => e[0] === "phone_click").map((e) => e[1].link_location),
  ),
  JSON.stringify(["header", "body", "sticky_bar"]),
);
assert.equal(
  JSON.stringify(
    ev.filter((e) => e[0] === "text_click").map((e) => e[1].link_location),
  ),
  JSON.stringify(["body"]),
);
assert.equal(ev.filter((e) => e[0] === "form_start").length, 1);
const attr = w.ppsAttribution();
assert.equal(attr.utm_source, "google");
assert.equal(attr.utm_campaign, "gbp");
assert.equal(attr.landing_page, "/locations/hayden-id/");
w.ppsTrack("generate_lead", { form_id: "quote_form" });
const lead = events(w).find((e) => e[0] === "generate_lead");
assert.ok(lead);
assert.equal(lead[1].transport_type, "beacon");
assert.equal(lead[1].form_id, "quote_form");
// first touch is kept
// 2. localhost / preview: nothing sent
for (const u of [
  "http://localhost:3000/",
  "https://preview.callpreferredplumbing.com/",
  "https://abc.pages.dev/",
]) {
  w = boot(u);
  assert.ok(
    ![...w.document.scripts].some((s) => s.src.includes("googletagmanager")),
    "no gtag on " + u,
  );
  w.document
    .getElementById("b")
    .dispatchEvent(
      new w.MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  assert.equal(events(w).length, 0);
}
// 3. internal flag
w = boot("https://www.callpreferredplumbing.com/?internal=1");
assert.ok(
  ![...w.document.scripts].some((s) => s.src.includes("googletagmanager")),
  "internal=1 disables",
);
// 4. debug override on localhost
w = boot("http://localhost:3000/?ga_debug=1");
assert.ok(
  [...w.document.scripts].some((s) => s.src.includes("googletagmanager")),
  "ga_debug enables on localhost",
);

// 5. Text-node targets, middle-click, and a second script load
w = boot(
  "https://www.callpreferredplumbing.com/services/emergency/post-falls-id/",
);
const bodyLink = w.document.getElementById("b");
bodyLink.firstChild.dispatchEvent(
  new w.MouseEvent("click", { bubbles: true, cancelable: true }),
);
assert.equal(
  events(w).filter((e) => e[0] === "phone_click").length,
  1,
  "text node inside tel: fires phone_click",
);
w.document
  .getElementById("h")
  .dispatchEvent(
    new w.MouseEvent("auxclick", {
      bubbles: true,
      cancelable: true,
      button: 1,
    }),
  );
assert.equal(
  events(w).filter((e) => e[0] === "phone_click").length,
  2,
  "middle click fires phone_click once",
);
w.document
  .getElementById("s")
  .dispatchEvent(
    new w.MouseEvent("auxclick", {
      bubbles: true,
      cancelable: true,
      button: 2,
    }),
  );
assert.equal(
  events(w).filter((e) => e[0] === "phone_click").length,
  2,
  "right click does not fire phone_click",
);
const beforeSecondLoad = events(w).filter((e) => e[0] === "phone_click").length;
w.eval(src);
w.document
  .getElementById("t")
  .dispatchEvent(
    new w.MouseEvent("click", { bubbles: true, cancelable: true }),
  );
assert.equal(
  events(w).filter((e) => e[0] === "text_click").length,
  1,
  "second script load does not double the listener",
);
assert.equal(
  events(w).filter((e) => e[0] === "phone_click").length,
  beforeSecondLoad,
);

// 6. generate_lead is wired only after a successful /api/contact response
const quoteForm = fs.readFileSync(
  path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../src/components/QuoteForm.tsx",
  ),
  "utf8",
);
const estimateForm = fs.readFileSync(
  path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../src/components/EstimateForm.tsx",
  ),
  "utf8",
);
const analyticsTs = fs.readFileSync(
  path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../src/lib/analytics.ts",
  ),
  "utf8",
);
assert.match(analyticsTs, /transport_type:\s*"beacon"/);
for (const [label, source] of [
  ["QuoteForm", quoteForm],
  ["EstimateForm", estimateForm],
]) {
  const gate = source.indexOf("!result?.success");
  const lead = source.indexOf("trackLead(");
  const catchAt = source.indexOf("} catch");
  assert.ok(
    gate !== -1 && lead > gate && (catchAt === -1 || lead < catchAt),
    `${label} sends generate_lead only after success`,
  );
}
console.log("analytics tests passed");
