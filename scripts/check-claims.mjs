import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");
const factsSource = await readFile(
  path.join(root, "src/data/facts.ts"),
  "utf8",
);
const profilesSource = await readFile(
  path.join(root, "src/data/profiles.ts"),
  "utf8",
);
const reviews = JSON.parse(
  await readFile(path.join(root, "src/data/reviews.json"), "utf8"),
);

function isNull(field) {
  return new RegExp(`${field}:\\s*null`).test(factsSource);
}

function readFact(field) {
  const match = factsSource.match(
    new RegExp(`${field}:\\s*(null|true|false|"[^"]*"|\\d+)`),
  );
  if (!match) return undefined;
  const raw = match[1];
  if (raw === "null") return null;
  if (raw === "true") return true;
  if (raw === "false") return false;
  if (raw.startsWith('"')) return raw.slice(1, -1);
  return Number(raw);
}

const yearsInTrade = readFact("yearsInTrade");
const foundedYear = readFact("foundedYear");
const ownersRelationship = readFact("ownersRelationship");
const bonded = readFact("bonded");
const texting = readFact("texting");

/** Company age must never be stated as 38 years. Ron's experience phrase is allowed. */
const alwaysFail = [
  { pattern: /combined years/i },
  {
    pattern:
      /38\+\s*years?\s+in\s+business|38\s+years?\s+in\s+business|years in business.{0,40}(?:38\+|38\s+years)/i,
  },
  { pattern: /in business for 38\+?\s*years?/i },
  { pattern: /38\+?\s*-?\s*years?\s*-?\s*old/i },
];

const rules = [
  ...alwaysFail.map((rule) => ({ ...rule, when: () => true })),
  {
    pattern: /father-and-son|father-son|father and son/i,
    when: () => isNull("ownersRelationship"),
  },
  {
    pattern: /38\+|38 years/i,
    when: () => isNull("yearsInTrade"),
  },
  { pattern: /500\+/i, when: () => isNull("jobsCompleted") },
  {
    pattern: /under 1 hour|within the hour/i,
    when: () => isNull("avgResponse"),
  },
  {
    pattern: /license\s*#\s*[A-Za-z0-9]/i,
    when: () => isNull("licenseNumber"),
  },
  {
    pattern: /sms:|text us/i,
    when: () => texting !== true,
  },
];

/**
 * 24/7 and 24-hour wording is a claim unless the nearby sentence denies it
 * ("not a 24-hour service") or a question is answered "No."
 */
function availabilityErrors(html, relative) {
  const found = [];
  const re = /24\s*\/\s*7|24[\s-]?hours?/gi;
  for (const match of html.matchAll(re)) {
    const before = html
      .slice(Math.max(0, match.index - 120), match.index)
      .replace(/<[^>]+>/g, " ");
    const after = html
      .slice(match.index + match[0].length, match.index + match[0].length + 320)
      .replace(/<[^>]+>/g, " ");
    const denied =
      /\b(not|no|never|n't|without)\b[^.]{0,60}$/i.test(before) ||
      /\?[^?]{0,180}\bNo\b/.test(after);
    if (!denied) {
      found.push(
        `${relative}: claims round-the-clock service (${match[0].trim()})`,
      );
    }
  }
  return found;
}

function experienceWordingErrors(html, relative) {
  if (yearsInTrade == null) return [];
  const found = [];
  const re = /38\+\s*years?|38\s+years/gi;
  for (const match of html.matchAll(re)) {
    const start = Math.max(0, match.index - 40);
    const end = Math.min(html.length, match.index + match[0].length + 140);
    const window = html.slice(start, end).replace(/<[^>]+>/g, " ");
    if (!/plumbing experience/i.test(window)) {
      found.push(
        `${relative}: 38+ years must read as plumbing experience, not company age`,
      );
    }
  }
  return found;
}

async function walk(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    result.push(...(entry.isDirectory() ? await walk(file) : [file]));
  }
  return result;
}

const errors = [];
const files = (await walk(out)).filter((file) => file.endsWith(".html"));
const active = rules.filter((rule) => rule.when());
const ids = new Map();

function typeKey(value) {
  const list = Array.isArray(value) ? value : [value];
  return list.filter(Boolean).map(String).sort().join("|");
}

function walkNode(node, file) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) walkNode(item, file);
    return;
  }
  if (typeof node["@id"] === "string" && node["@type"]) {
    const key = typeKey(node["@type"]);
    const previous = ids.get(node["@id"]);
    if (previous && previous !== key) {
      errors.push(
        `${file}: @id ${node["@id"]} has conflicting types ${previous} vs ${key}`,
      );
    } else if (!previous) {
      ids.set(node["@id"], key);
    }
  }
  if ("streetAddress" in node) {
    errors.push(`${file}: JSON-LD includes streetAddress`);
  }
  if (node["@type"] === "AggregateRating" || "aggregateRating" in node) {
    errors.push(`${file}: JSON-LD includes aggregateRating`);
  }
  if (node.sameAs) {
    const values = Array.isArray(node.sameAs) ? node.sameAs : [node.sameAs];
    for (const url of values) {
      if (typeof url !== "string" || !url.startsWith("https://")) {
        errors.push(`${file}: sameAs is not an https URL (${url})`);
      }
    }
  }
  for (const value of Object.values(node)) walkNode(value, file);
}

let sawExperience = false;
let sawFounding = false;
let sawFamily = false;
let sawBonded = false;
let sawText = false;
const experiencePhrase =
  typeof yearsInTrade === "number"
    ? new RegExp(`${yearsInTrade}\\+\\s*years of plumbing experience`, "i")
    : null;
const foundingPattern =
  typeof foundedYear === "number"
    ? new RegExp(`"foundingDate":\\s*"${foundedYear}"`)
    : null;

for (const file of files) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(out, file);
  for (const rule of active) {
    if (rule.pattern.test(html)) {
      errors.push(`${relative}: matched ${rule.pattern}`);
    }
  }
  errors.push(...availabilityErrors(html, relative));
  errors.push(...experienceWordingErrors(html, relative));
  if (experiencePhrase?.test(html)) sawExperience = true;
  if (foundingPattern?.test(html)) sawFounding = true;
  if (/father-and-son|father-son|father and son/i.test(html)) sawFamily = true;
  if (
    /licensed, insured, and bonded|licensed, insured & bonded|insured and bonded/i.test(
      html,
    )
  ) {
    sawBonded = true;
  }
  if (/sms:\+12082903889/i.test(html) && /text us/i.test(html)) sawText = true;
  for (const match of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${relative}: JSON-LD did not parse (${error.message})`);
      continue;
    }
    walkNode(data, relative);
  }
}

const allowed = [...profilesSource.matchAll(/url:\s*"(https:[^"]+)"/g)].map(
  (match) => match[1],
);
for (const [id, type] of ids) {
  void id;
  void type;
}
const sameAsInHtml = files.length;
void sameAsInHtml;
for (const file of files) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/"sameAs":(\[[^\]]*\]|"https:[^"]+")/g)) {
    const urls = match[1].startsWith("[")
      ? [...match[1].matchAll(/"(https:[^"]+)"/g)].map((item) => item[1])
      : [match[1].replaceAll('"', "")];
    for (const url of urls) {
      if (!allowed.includes(url)) {
        errors.push(
          `${path.relative(out, file)}: sameAs URL is not in profiles.ts (${url})`,
        );
      }
    }
  }
}

const reviewsHtmlPath = path.join(out, "reviews/index.html");
let reviewsHtml = "";
try {
  reviewsHtml = await readFile(reviewsHtmlPath, "utf8");
} catch {
  errors.push("reviews/index.html is missing");
}
const sitemap = await readFile(path.join(out, "sitemap.xml"), "utf8");
const indexable = reviews.length >= 3;
if (!indexable) {
  if (reviewsHtml && !/noindex/i.test(reviewsHtml)) {
    errors.push("reviews page is missing noindex while fewer than 3 reviews");
  }
  if (sitemap.includes("/reviews/")) {
    errors.push("sitemap includes /reviews/ while fewer than 3 reviews");
  }
} else if (!sitemap.includes("/reviews/")) {
  errors.push("sitemap is missing /reviews/ though 3 or more reviews exist");
}

for (const route of [
  "/guides/",
  "/guides/frozen-pipes-north-idaho/",
  "/guides/hard-water-north-idaho/",
]) {
  if (!sitemap.includes(route)) errors.push(`sitemap is missing ${route}`);
}
if (sitemap.includes("/downloads/")) {
  errors.push("sitemap includes a download");
}

if (experiencePhrase && !sawExperience) {
  errors.push(
    `missing confirmed wording: ${yearsInTrade}+ years of plumbing experience`,
  );
}
if (foundingPattern && !sawFounding) {
  errors.push(`missing foundingDate ${foundedYear} in JSON-LD`);
}
if (
  typeof ownersRelationship === "string" &&
  /father/i.test(ownersRelationship) &&
  !sawFamily
) {
  errors.push(
    "ownersRelationship is set but father-and-son wording is not in the export",
  );
}
if (bonded === true && !sawBonded) {
  errors.push(
    "bonded is true but licensed, insured, and bonded is not in the export",
  );
}
if (texting === true && !sawText) {
  errors.push("texting is true but a Text us sms link is not in the export");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Claims and JSON-LD checks passed for ${files.length} HTML files (${ids.size} @id values).`,
);
