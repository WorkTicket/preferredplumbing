import { facts } from "@/data/facts";
import { site } from "@/data/site";

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const HUNTER_ID = `${site.url}/#hunter-norris`;

/** Service names already published on the site. No credential claims. */
export const SERVICE_KNOWLEDGE = [
  "radiant floor heating",
  "heated driveways",
  "tankless water heaters",
  "water heaters",
  "drain cleaning",
  "sewer line replacement",
  "new construction plumbing",
] as const;

export function hunterPersonNode() {
  return {
    "@type": "Person",
    "@id": HUNTER_ID,
    name: "Hunter Norris",
    jobTitle: "Owner",
    url: `${site.url}/about/`,
    worksFor: { "@id": ORGANIZATION_ID },
    knowsAbout: [...SERVICE_KNOWLEDGE],
  };
}

export function ronPersonNode() {
  if (!facts.ron.role) return null;
  return {
    "@type": "Person",
    "@id": `${site.url}/#ron-norris`,
    name: "Ron Norris",
    jobTitle: facts.ron.role,
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

export function articleAuthorNode() {
  return {
    "@type": "Person",
    "@id": HUNTER_ID,
    name: "Hunter Norris",
    url: `${site.url}/about/`,
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).toString(),
    })),
  };
}
