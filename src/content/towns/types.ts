export type Block =
  | { t: "p"; html: string }
  | { t: "quote"; html: string }
  | { t: "ul" | "ol"; items: { html: string; licenseSlot: boolean }[] }
  /** Optional owner-supplied content; renders nothing until filled in owner-fillins.ts */
  | { t: "slot"; slot: "photo" | "job" | "commercial" | "review" };

export type TownContent = {
  slug: string; // e.g. "hayden-id" (matches /locations/hayden-id/)
  name: string;
  state: string;
  seo: { title: string; description: string; h1: string };
  intro: Block[];
  sections: { id: string; heading: string; blocks: Block[] }[];
  faqs: { q: string; a: string }[];
  cta: { heading: string; blocks: Block[] } | null;
  neighborhoods: string[];
};
