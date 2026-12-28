import test from "node:test";
import assert from "node:assert/strict";
import {
  isProductionHost,
  makePayload,
  accepted,
} from "../public/intake-contract.mjs";
const location = (url) => new URL(url);
const sample = {
  name: "Local QA Test",
  phone: "2085550100",
  town: "Rathdrum",
  service: "New Construction",
  email: "",
  details: "Synthetic local test, do not deliver.",
  _honey: "",
  "project-stage": "Design / plans",
  "preferred-timing": "Spring",
};
test("only real canonical HTTPS production can send", () => {
  assert.equal(
    isProductionHost(
      location("https://www.callpreferredplumbing.com/contact/"),
      "production",
    ),
    true,
  );
  for (const url of [
    "https://callpreferredplumbing.com/",
    "http://www.callpreferredplumbing.com/",
    "https://www.callpreferredplumbing.com:444/",
    "https://preview.callpreferredplumbing.com/",
    "http://127.0.0.1:8080/",
    "https://www.callpreferredplumbing.com.example.com/",
  ])
    assert.equal(isProductionHost(location(url), "production"), false, url);
  assert.equal(
    isProductionHost(
      location("https://www.callpreferredplumbing.com/"),
      "preview",
    ),
    false,
  );
});
test("valid body maps to existing Worker without disclosing analytics PII", () => {
  const r = makePayload(sample, "synthetic-token", "/contact/?private=1", {
    utm_source: "google",
    landing_page: "/services/?private=1",
    referrer: "https://example.com/page?email=hidden@example.com",
  });
  assert.deepEqual(r.errs, []);
  assert.equal(r.data.city, "Rathdrum");
  assert.equal(r.data.service, "New Construction");
  assert.match(r.data.message, /Project stage: Design \/ plans/);
  assert.equal(r.data.page, "/contact/");
  assert.equal(r.data.landing_page, "/services/");
  assert.equal(r.data.referrer, "https://example.com/page");
  assert.deepEqual(r.lead, {
    form_id: "estimate_form",
    lead_town: "rathdrum",
    lead_issue: "new-construction",
  });
});
test("arbitrary town never becomes high-cardinality analytics data", () => {
  const r = makePayload(
    { ...sample, town: "123 private address" },
    "token",
    "/contact/",
  );
  assert.equal(r.lead.lead_town, "other");
});
test("invalid required fields, service and token cannot submit", () => {
  const r = makePayload(
    {
      name: "A",
      phone: "12",
      town: "",
      service: "not in catalog",
      details: "x",
      email: "no",
    },
    "",
    "/contact/",
  );
  assert.equal(r.errs.length, 7);
});
test("strict successful response only", () => {
  assert.equal(accepted({ ok: true }, { success: true }), true);
  for (const x of [
    { success: "true" },
    { success: 1 },
    null,
    {},
    { success: false },
  ])
    assert.equal(accepted({ ok: true }, x), false);
  assert.equal(accepted({ ok: false }, { success: true }), false);
});

test("consented low-cardinality attribution includes verified service-area town names", () => {
  for (const town of ["Hayden Lake", "Dalton Gardens", "Sagle", "Ponderay"]) {
    const r = makePayload({ ...sample, town }, "synthetic-token", "/contact/");
    assert.equal(r.lead.lead_town, town.toLowerCase());
    assert.deepEqual(Object.keys(r.lead).sort(), ["form_id", "lead_issue", "lead_town"]);
  }
});
