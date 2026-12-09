import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");
const factsSource = await readFile(path.join(root, "src/data/facts.ts"), "utf8");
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

const rules = [
  { pattern: /24\/7/i, when: () => true },
  { pattern: /24[\s-]?hours?/i, when: () => true },
  {
    pattern: /father-and-son|father-son|father and son/i,
    when: () => isNull("ownersRelationship"),
  },
  {
    pattern: /38\+|38 years|combined years|years in business/i,
    when: () => isNull("yearsInTrade"),
  },
  { pattern: /500\+/i, when: () => isNull("jobsCompleted") },
  {
    pattern: /under 1 hour|within the hour/i,
    when: () => isNull("avgResponse"),
  },
  { pattern: /license\s*#\s*[A-Za-z0-9]/i, when: () => isNull("licenseNumber") },
];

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

for (const file of files) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(out, file);
  for (const rule of active) {
    if (rule.pattern.test(html)) {
      errors.push(`${relative}: matched ${rule.pattern}`);
    }
  }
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

const allowed = [
  ...profilesSource.matchAll(/url:\s*"(https:[^"]+)"/g),
].map((match) => match[1]);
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

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Claims and JSON-LD checks passed for ${files.length} HTML files (${ids.size} @id values).`,
);
