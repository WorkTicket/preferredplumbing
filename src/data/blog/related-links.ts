export type RelatedLink = {
  href: string;
  label: string;
  group: "area" | "guide";
};

const area = (href: string, label: string): RelatedLink => ({
  href,
  label,
  group: "area",
});

const guide = (href: string, label: string): RelatedLink => ({
  href,
  label,
  group: "guide",
});

const heated = guide(
  "/services/heated-driveways/",
  "heated driveway installation",
);
const postFalls = area("/locations/post-falls-id/", "plumbing in Post Falls");
const rathdrum = area("/locations/rathdrum-id/", "plumbing in Rathdrum");
const waterHeaters = guide("/services/water-heaters/", "water heater service");
const rathdrumHeaters = guide(
  "/services/water-heaters/rathdrum-id/",
  "water heaters in Rathdrum",
);
const hardWater = guide(
  "/guides/hard-water-north-idaho/",
  "hard water by town",
);
const tankless = guide(
  "/services/tankless-water-heaters/",
  "tankless water heaters",
);
const cda = area(
  "/locations/coeur-dalene-id/",
  "plumbing in Coeur d'Alene",
);
const drains = guide("/services/drain-cleaning/", "drain cleaning");
const sewer = guide("/services/sewer-line/", "sewer line repair");
const athol = area("/locations/athol-id/", "plumbing in Athol");
const hayden = area("/locations/hayden-id/", "plumbing in Hayden");
const radiant = guide("/services/radiant-heat/", "radiant floor heating");
const newBuild = guide(
  "/services/new-construction/",
  "new construction plumbing",
);
const frozen = guide(
  "/guides/frozen-pipes-north-idaho/",
  "frozen pipe and winterizing guide",
);
const emergency = guide("/services/emergency/", "emergency plumbing");
const spiritLake = area(
  "/locations/spirit-lake-id/",
  "plumbing in Spirit Lake",
);
const about = guide("/about/", "about the company");

/** Blog internal links. Equivalent to a relatedLinks field on each post. */
export const relatedLinksBySlug: Record<string, RelatedLink[]> = {
  "heated-driveway-snow-loads-spirit-lake": [
    heated,
    cda,
    hayden,
  ],
  "heated-driveway-cost-north-idaho": [heated, postFalls, rathdrum],
  "heated-driveway-worth-it-north-idaho": [heated, postFalls, rathdrum],
  "water-heater-repair-or-replace": [
    waterHeaters,
    rathdrumHeaters,
    postFalls,
    hardWater,
  ],
  "water-heater-installation-cost-idaho": [
    waterHeaters,
    rathdrumHeaters,
    postFalls,
    hardWater,
  ],
  "why-is-my-water-heater-leaking": [
    waterHeaters,
    rathdrumHeaters,
    postFalls,
    hardWater,
  ],
  "tankless-water-heater-cost-north-idaho": [tankless, cda],
  "tankless-vs-tank-water-heaters-north-idaho": [tankless, cda],
  "drain-cleaning-cost-north-idaho": [drains, sewer, athol, hayden],
  "drains-backing-up": [drains, sewer, athol, hayden],
  "why-does-my-drain-keep-backing-up": [drains, sewer, athol, hayden],
  "what-to-do-when-sewer-backs-up": [drains, sewer, athol, hayden],
  "sewer-line-repair-cost-idaho": [sewer, postFalls],
  "sewer-repair-vs-replacement-north-idaho": [sewer, postFalls],
  "trenchless-sewer-repair-north-idaho": [sewer, postFalls],
  "signs-sewer-line-replacement-north-idaho": [sewer, postFalls],
  "radiant-heat-cost-north-idaho": [radiant, newBuild, rathdrum],
  "how-radiant-heat-works-idaho": [radiant, newBuild, rathdrum],
  "radiant-heat-vs-forced-air-idaho": [radiant, newBuild, rathdrum],
  "is-radiant-floor-heating-worth-it-idaho": [radiant, newBuild, rathdrum],
  "radiant-heat-new-construction-idaho": [radiant, newBuild, rathdrum],
  "burst-pipe-winter-idaho-what-to-do": [frozen, emergency, spiritLake],
  "emergency-plumbing-when-to-call-spirit-lake": [
    frozen,
    emergency,
    spiritLake,
  ],
  "water-heater-winter-checklist-north-idaho": [
    frozen,
    waterHeaters,
    hardWater,
  ],
  "septic-system-bonner-county-idaho": [
    guide("/services/septic-systems/", "septic systems"),
    area("/locations/priest-river-id/", "plumbing in Priest River"),
    area("/locations/sandpoint-id/", "plumbing in Sandpoint"),
  ],
  "commercial-plumbing-contractor-north-idaho": [
    guide("/services/commercial/", "commercial plumbing"),
    cda,
  ],
  "plumbing-permits-spirit-lake-idaho": [spiritLake, about],
  "plumber-cost-spirit-lake-idaho": [spiritLake, about],
  "how-to-choose-plumber-spirit-lake-idaho": [spiritLake, about],
};
