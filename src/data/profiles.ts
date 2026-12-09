/**
 * Public profiles already on the site.
 * TODO add after verified: Google Business Profile, Bing Places,
 * Apple Business Connect, Yelp, BBB, Houzz, Nextdoor, LinkedIn,
 * Alignable, Foursquare.
 * Do not invent URLs. Add a url only when the owner supplies it.
 */
export type Profile = {
  name: string;
  url: string;
  /** Where a customer can leave a review. Omit when unknown. */
  reviewUrl?: string;
};

export const profiles: Profile[] = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/p/Preferred-Plumbing-Solutions-61592338401631/",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@preferredhnorris",
  },
  {
    name: "Google Maps",
    url: "https://maps.app.goo.gl/ne3NdeDCnQqC3Zni7",
    reviewUrl: "https://maps.app.goo.gl/ne3NdeDCnQqC3Zni7",
  },
];

export const sameAs = profiles.map((profile) => profile.url).filter(Boolean);

export const reviewLinks = profiles.flatMap((profile) =>
  profile.reviewUrl
    ? [{ name: profile.name, url: profile.reviewUrl }]
    : [],
);
