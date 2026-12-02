export const site = {
  name: "Preferred Plumbing Solutions",
  phone: "208-290-3889",
  phoneHref: "tel:2082903889",
  hunterEmail: "preferredhnorris@gmail.com",
  ronEmail: "preferredrnorris@gmail.com",
  hunterEmailParts: { user: "preferredhnorris", domain: "gmail.com" },
  ronEmailParts: { user: "preferredrnorris", domain: "gmail.com" },
  location: "Spirit Lake, Idaho 83869",
  hours: "Sunday–Friday, 7am–5pm",
  logo: "/assets/preferred-logo-truck.webp",
  facebook:
    "https://www.facebook.com/p/Preferred-Plumbing-Solutions-61592338401631/",
  tiktok: "https://www.tiktok.com/@preferredhnorris",
  googleReview: "https://maps.app.goo.gl/ne3NdeDCnQqC3Zni7",
  url:
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.callpreferredplumbing.com",
};

/**
 * The 12 towns on the Business Profile service area.
 * Other location pages may still exist; they are not listed as areaServed.
 * No street address is published.
 */
export const serviceAreaTowns = [
  { city: "Spirit Lake", state: "Idaho", region: "ID" },
  { city: "Athol", state: "Idaho", region: "ID" },
  { city: "Rathdrum", state: "Idaho", region: "ID" },
  { city: "Hayden", state: "Idaho", region: "ID" },
  { city: "Coeur d'Alene", state: "Idaho", region: "ID" },
  { city: "Post Falls", state: "Idaho", region: "ID" },
  { city: "Sandpoint", state: "Idaho", region: "ID" },
  { city: "Blanchard", state: "Idaho", region: "ID" },
  { city: "Priest River", state: "Idaho", region: "ID" },
  { city: "Oldtown", state: "Idaho", region: "ID" },
  { city: "Newport", state: "Washington", region: "WA" },
  { city: "Mead", state: "Washington", region: "WA" },
] as const;
