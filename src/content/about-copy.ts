import type { IconName } from "@/data/icons";

/** Short About-page blocks. Confirmed claims are filled from facts.ts at render. */
export const aboutWho = [
  "Hunter Norris is the owner. When you call 208-290-3889 during business hours, you reach the Spirit Lake shop, not a call center in another state.",
  "Hours are Sunday through Friday, 7am to 5pm. Saturday is closed. We do not quote a response time. The drive and the day's schedule are different for every call.",
  "The shop is in Spirit Lake, Idaho 83869. We do not publish a street address. If you need a meeting point for a bid, we set that when we schedule the visit.",
];

export const aboutWork: {
  href: string;
  title: string;
  text: string;
  icon: IconName;
  src: string;
  alt: string;
}[] = [
  {
    href: "/services/radiant-heat/",
    title: "Radiant floor heat",
    text: "Hydronic tubing in a slab or a framed floor. Bid after we see the site or the plans.",
    icon: "heat",
    src: "/assets/real-radiant-floor-residential-1.webp",
    alt: "Custom-home hydronic radiant loops and manifold before finished flooring",
  },
  {
    href: "/services/heated-driveways/",
    title: "Heated driveways",
    text: "The same idea under a driveway or walk, sized for snow instead of bare feet.",
    icon: "snow",
    src: "/assets/real-heated-driveway-residential-1.webp",
    alt: "Residential hydronic snow-melt tubing laid before the driveway pour",
  },
  {
    href: "/services/water-heaters/",
    title: "Water heaters",
    text: "Tank and tankless replacements. We say when hard water is the problem, and we test before recommending a softener.",
    icon: "tank",
    src: "/assets/real-water-heater-replacement-1.webp",
    alt: "Water heater installation",
  },
  {
    href: "/services/new-construction/",
    title: "New construction",
    text: "Underground, rough-in, and fixtures, including radiant when it is part of the mechanical plan.",
    icon: "home",
    src: "/assets/real-new-construction-rough-in-1.webp",
    alt: "New construction rough-in",
  },
  {
    href: "/services/remodels/",
    title: "Remodels",
    text: "Kitchens, baths, and the lines that have to move when a wall moves.",
    icon: "bath",
    src: "/assets/real-modern-bathroom-fixtures-1.webp",
    alt: "Modern bathroom vanity trim",
  },
  {
    href: "/services/emergency/",
    title: "Repairs",
    text: "Leaks, failed heaters, drains, gas lines, and frozen lines. Urgent work runs Sunday through Friday, 7am to 5pm.",
    icon: "wrench",
    src: "/assets/real-gas-line-installation-1.webp",
    alt: "Gas line installation",
  },
];

export const aboutAreas: { heading: string; links: { href: string; name: string }[] }[] =
  [
    {
      heading: "Kootenai County",
      links: [
        { href: "/locations/spirit-lake-id/", name: "Spirit Lake" },
        { href: "/locations/athol-id/", name: "Athol" },
        { href: "/locations/rathdrum-id/", name: "Rathdrum" },
        { href: "/locations/hayden-id/", name: "Hayden" },
        { href: "/locations/coeur-dalene-id/", name: "Coeur d'Alene" },
        { href: "/locations/post-falls-id/", name: "Post Falls" },
      ],
    },
    {
      heading: "Bonner County",
      links: [
        { href: "/locations/blanchard-id/", name: "Blanchard" },
        { href: "/locations/priest-river-id/", name: "Priest River" },
        { href: "/locations/oldtown-id/", name: "Oldtown" },
        { href: "/locations/sandpoint-id/", name: "Sandpoint" },
        { href: "/locations/clark-fork-id/", name: "Clark Fork" },
      ],
    },
    {
      heading: "Washington and Latah",
      links: [
        { href: "/locations/newport-wa/", name: "Newport" },
        { href: "/locations/chattaroy-wa/", name: "Chattaroy" },
        { href: "/locations/mead-wa/", name: "Mead" },
        { href: "/locations/moscow-id/", name: "Moscow" },
      ],
    },
  ];
