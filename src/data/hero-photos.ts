export type HeroPhoto = {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  mobileSrc?: string;
  alt?: string;
};

function plate(
  name: string,
  width: number,
  height: number,
  mobileWidth = 640,
): HeroPhoto {
  const src = `/assets/heroes/${name}-1024.webp`;
  const mobileSrc = `/assets/heroes/${name}-${mobileWidth}.webp`;
  return {
    src,
    width,
    height,
    srcSet: `${mobileSrc} ${mobileWidth}w, ${src} ${width}w`,
    sizes: "100vw",
    mobileSrc,
  };
}

function wide(name: string): HeroPhoto {
  return plate(name, 1024, 576);
}

function photo(name: string, width: number, height: number): HeroPhoto {
  return plate(name, width, height);
}

/** Homepage radiant-floor plate. Used only on `/`. */
export const homeHero: HeroPhoto = {
  src: "/assets/hero-home-1024.webp",
  width: 1024,
  height: 682,
  srcSet: "/assets/hero-home-640.webp 640w, /assets/hero-home-1024.webp 1024w",
  sizes: "100vw",
  mobileSrc: "/assets/hero-home-480.webp",
};

/** @deprecated Use homeHero. Kept so older imports keep working. */
export const siteHero: HeroPhoto = homeHero;
/** @deprecated Use homeHero. Kept so older imports keep working. */
export const lakeHero: HeroPhoto = homeHero;

export const serviceHeroPhotos: Record<string, HeroPhoto> = {
  emergency: wide("emergency"),
  "radiant-heat": photo("radiant-heat", 1024, 1365),
  "heated-driveways": photo("heated-driveways", 1024, 682),
  "new-construction": photo("new-construction", 1024, 1365),
  commercial: photo("commercial", 1024, 1365),
  "tankless-water-heaters": photo("tankless", 1024, 1365),
  "water-heaters": photo("water-heaters", 1024, 768),
  "water-softeners": photo("water-softeners", 1024, 1365),
  remodels: photo("remodels", 1024, 1365),
  "kitchen-remodels": wide("kitchen"),
  "bathroom-remodels": photo("bathroom-remodels", 1024, 682),
  "toilets-faucets": photo("toilets", 1024, 1365),
  "bathtubs-showers": photo("tubs", 1024, 1365),
  dishwashers: wide("dishwashers"),
  "sewer-line": photo("sewer", 1024, 768),
  "drain-cleaning": wide("drains"),
  "water-line": photo("water-line", 900, 675),
  "leak-detection": wide("leak"),
  "gas-line": photo("gas", 1024, 768),
  "septic-systems": photo("septic", 900, 1200),
};

export function serviceHeroPhoto(slug: string): HeroPhoto {
  const photoForSlug = serviceHeroPhotos[slug];
  if (!photoForSlug) {
    throw new Error(`Missing unique hero photo for service: ${slug}`);
  }
  return photoForSlug;
}

export const servicesHubHero = wide("services");
export const galleryHero = photo("gallery", 1024, 1365);
export const aboutHero = photo("about", 1024, 682);
export const contactHero = wide("contact");
export const blogIndexHero = wide("blog");
export const faqsHero = wide("faqs");
export const learnHero = wide("learn");
export const guidesHero = wide("guides");
export const frozenPipesHero = wide("frozen");
export const hardWaterHero = wide("hard-water");
export const reviewsHero = wide("reviews");
export const privacyHero = wide("privacy");
export const termsHero = wide("terms");
export const locationsHubHero = wide("locations");
export const rathdrumWaterHeaterHero = wide("wh-rathdrum");

const locationHeroPhotos: Record<string, HeroPhoto> = {
  "spirit-lake-id": wide("spirit-lake"),
  "coeur-dalene-id": wide("coeur-dalene"),
  "post-falls-id": wide("post-falls"),
  "hayden-id": wide("hayden"),
  "rathdrum-id": wide("rathdrum"),
  "sandpoint-id": wide("sandpoint"),
  "athol-id": wide("athol"),
  "blanchard-id": wide("blanchard"),
  "chattaroy-wa": wide("chattaroy"),
  "clark-fork-id": wide("clark-fork"),
  "mead-wa": wide("mead"),
};

export function locationHero(slug: string): HeroPhoto {
  const photoForSlug = locationHeroPhotos[slug];
  if (!photoForSlug) {
    throw new Error(`Missing unique hero photo for location: ${slug}`);
  }
  return photoForSlug;
}

const serviceTownHeroPhotos: Record<string, HeroPhoto> = {
  "/services/emergency/post-falls-id/": wide("emergency-post-falls"),
  "/services/water-heaters/sandpoint-id/": wide("wh-sandpoint"),
  "/services/new-construction/coeur-dalene-id/": wide("nc-coeur-dalene"),
  "/services/new-construction/rathdrum-id/": wide("nc-rathdrum"),
};

export function serviceTownHero(path: string): HeroPhoto {
  const photoForPath = serviceTownHeroPhotos[path];
  if (!photoForPath) {
    throw new Error(`Missing unique hero photo for service town: ${path}`);
  }
  return photoForPath;
}
