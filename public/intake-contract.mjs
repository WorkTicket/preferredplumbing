/** The frontend contract for the existing Preferred contact Worker.
 * Keep public configuration separate from secrets: the Worker owns recipients,
 * CAPTCHA verification, rate limits and email delivery. This never sends data.
 */
export const SITE_KEY = "0x4AAAAAAFoontrgAeyZ2g5v";
export const ENDPOINT = "/api/contact";
export const SERVICES = new Set([
  "Emergency",
  "Drain Cleaning",
  "Leak Detection",
  "Sewer Line",
  "Water Line",
  "Radiant Heat",
  "Heated Driveways",
  "Water Heaters",
  "Tankless Water Heaters",
  "Water Softeners",
  "New Construction",
  "Commercial",
  "Remodels",
  "Kitchen Remodels",
  "Bathroom Remodels",
  "Toilets Faucets",
  "Bathtubs Showers",
  "Dishwashers",
  "Gas Line",
  "Septic Systems",
  "Other / Not sure",
]);
const towns = new Set([
  "spirit lake",
  "athol",
  "rathdrum",
  "hayden",
  "coeur d'alene",
  "coeur d’alene",
  "post falls",
  "sandpoint",
  "blanchard",
  "priest river",
  "oldtown",
  "clark fork",
  "newport",
  "chattaroy",
  "mead",
  "moscow",
  "bayview",
  "hayden lake",
  "dalton gardens",
  "sagle",
  "ponderay",
]);
const attributionKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
];
const clean = (value, limit) =>
  typeof value === "string" ? value.trim().slice(0, limit) : "";
const pathOnly = (value) =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value.split(/[?#]/, 1)[0].slice(0, 200)
    : "";
export function isProductionHost(location, mode) {
  return (
    mode === "production" &&
    location.protocol === "https:" &&
    location.hostname === "www.callpreferredplumbing.com" &&
    (!location.port || location.port === "443")
  );
}
export function accepted(response, result) {
  return response?.ok === true && result?.success === true;
}
export function makePayload(fields, token, page, attribution = {}) {
  let details = clean(fields.details, 1800);
  const svc = clean(fields.service, 100);
  const city = clean(fields.town, 80);
  const name = clean(fields.name, 120),
    phone = clean(fields.phone, 30),
    email = clean(fields.email, 200);
  const errs = [];
  if (name.length < 2) errs.push("Please enter your full name.");
  if (phone.replace(/\D/g, "").length < 10)
    errs.push("Please enter a valid phone number.");
  if (city.length < 2) errs.push("Please enter your town or ZIP.");
  if (!SERVICES.has(svc)) errs.push("Please select a service.");
  if (details.length < 10) errs.push("Please describe your project briefly.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errs.push("Please enter a valid email.");
  if (!clean(token, 5000)) errs.push("Please complete the security check.");
  for (const [key, label] of [
    ["project-stage", "Project stage"],
    ["preferred-timing", "Timing"],
    ["plans", "Plans available"],
  ]) {
    const value = clean(fields[key], 180);
    if (value) details += "\n" + label + ": " + value;
  }
  const data = {
    name,
    phone,
    email,
    city,
    service: svc,
    message: details,
    referral: clean(fields.referral, 150),
    _honey: clean(fields._honey, 100),
    turnstileToken: clean(token, 5000),
    form_id: "estimate_form",
    page: pathOnly(page),
  };
  for (const k of attributionKeys) {
    const value = clean(attribution[k], 200);
    if (value) data[k] = value;
  }
  if (pathOnly(attribution.landing_page))
    data.landing_page = pathOnly(attribution.landing_page);
  try {
    const ref = new URL(attribution.referrer || "");
    if (["https:", "http:"].includes(ref.protocol))
      data.referrer = (ref.origin + ref.pathname).slice(0, 200);
  } catch {}
  // Keep lead analytics low-cardinality and free from customer-entered PII.
  const lead = {
    form_id: "estimate_form",
    lead_town: towns.has(city.toLowerCase()) ? city.toLowerCase() : "other",
    lead_issue: SERVICES.has(svc)
      ? svc
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
      : "other",
  };
  return { data, errs, lead };
}
