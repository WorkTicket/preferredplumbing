export type ServiceTownSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  /** Render as an ordered list when the section is a sequence of stages. */
  ordered?: boolean;
  bullets?: string[];
  links?: { href: string; label: string }[];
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
  intro: string[];
  hoursNote: boolean;
  sections: ServiceTownSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};
