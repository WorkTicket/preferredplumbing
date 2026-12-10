export type HeroPhoto = {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  mobileSrc?: string;
  alt?: string;
};

/** Brand lake photo already used as the sitewide hero plate. */
export const lakeHero: HeroPhoto = {
  src: "/assets/lake-1024.webp",
  width: 1024,
  height: 683,
  srcSet:
    "/assets/lake-640.webp 640w, /assets/lake-1024.webp 1024w, /assets/lake-1536.webp 1536w",
  sizes: "100vw",
  mobileSrc: "/assets/lake-480.webp",
};

function job(src: string, width = 1200, height = 800): HeroPhoto {
  return { src, width, height, sizes: "100vw" };
}

/** Real job photos for service heroes. Lake is the fallback. */
export const serviceHeroPhotos: Record<string, HeroPhoto> = {
  emergency: job("/assets/repairs-realistic.webp"),
  "radiant-heat": job("/assets/real-radiant-floor-residential-1.webp"),
  "heated-driveways": job("/assets/real-heated-driveway-residential-1.webp"),
  "new-construction": job("/assets/real-new-construction-rough-in-1-w960.webp"),
  commercial: job("/assets/real-commercial-plumbing-project-1.webp"),
  "tankless-water-heaters": job("/assets/real-water-heater-replacement-1.webp"),
  "water-heaters": job("/assets/real-water-heater-replacement-1.webp"),
  "water-softeners": job("/assets/real-well-pump-system-1.webp"),
  remodels: job("/assets/real-modern-bathroom-fixtures-1.webp"),
  "kitchen-remodels": job("/assets/real-modern-bathroom-fixtures-1.webp"),
  "bathroom-remodels": job("/assets/real-shower-tub-installation-1.webp"),
  "toilets-faucets": job("/assets/real-toilets-faucets-trim-1.webp"),
  "bathtubs-showers": job("/assets/real-shower-tub-installation-1.webp"),
  dishwashers: job("/assets/real-modern-bathroom-fixtures-1.webp"),
  "sewer-line": job("/assets/real-site-excavation-1.webp"),
  "drain-cleaning": job("/assets/real-site-excavation-1.webp"),
  "water-line": job("/assets/real-under-slab-plumbing-1.webp"),
  "leak-detection": job("/assets/real-under-slab-plumbing-1.webp"),
  "gas-line": job("/assets/real-gas-line-installation-4.webp"),
  "septic-systems": job("/assets/real-septic-system-installation-1.webp"),
};

export function serviceHeroPhoto(slug: string): HeroPhoto {
  return serviceHeroPhotos[slug] ?? lakeHero;
}

export const servicesHubHero = job(
  "/assets/real-new-construction-rough-in-1-w960.webp",
);
export const galleryHero = job("/assets/real-modern-bathroom-fixtures-1.webp");
export const aboutHero = job("/assets/real-radiant-floor-residential-1.webp");
export const contactHero = lakeHero;
