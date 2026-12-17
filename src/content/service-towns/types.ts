export type ServiceTownSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  /** Paragraphs after the list, still inside the section. */
  trailing?: string[];
  /** Render as an ordered list when the section is a sequence of stages. */
  ordered?: boolean;
  bullets?: string[];
  links?: { href: string; label: string }[];
  image?: { src: string; alt: string; width: number; height: number };
};

export type ServiceTownContent = {
  path: string;
  serviceType: string;
  city: string;
  region: "ID" | "WA";
  stateName: string;
  eyebrow: string;
  breadcrumb: { name: string; href?: string }[];
  heroImage: string;
  /** serviceHeroPhoto key. Defaults from the quote issue when omitted. */
  heroSlug?: string;
  /** Quote form preset. Defaults from the service name when omitted. */
  defaultIssue?:
    | "leak-repair"
    | "water-heater"
    | "drain-sewer"
    | "water-softener"
    | "remodel"
    | "new-construction"
    | "radiant-heat"
    | "other";
  /** Sunday–Friday 07:00–17:00 on the Service node. No Saturday. */
  hoursAvailable?: boolean;
  intro: string[];
  /** Shown above the quote form. */
  cta?: string;
  hoursNote: boolean;
  sections: ServiceTownSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};
