/**
 * OWNER FILL-INS — everything here is optional and renders nothing until filled.
 * No placeholder text ever ships: empty = section/line simply doesn't appear.
 *
 * Rules: real jobs only, neighborhood (never a street address), real reviews quoted word for word.
 */
export type Fillin = {
  /** Idaho plumbing contractor license, e.g. "PLB-1234" — shows as "Idaho license #…" in the trust list. */
  license?: string;
  /** 1–2 real job photos. Put files under /public/assets/towns/<slug>/ */
  photo?: { src: string; alt: string; width: number; height: number };
  /** 2–3 sentences: neighborhood, what failed, what you did, result. */
  job?: string;
  /** Commercial project, business TYPE only, with the customer's permission. */
  commercial?: string;
  /** Real Google review, exact words. */
  review?: { quote: string; author: string; month: string };
};

export const FILLINS: Record<string, Fillin> = {
  "post-falls-id": {},
  "coeur-dalene-id": {},
  "rathdrum-id": {
    // Real Google review only. Leave this commented until the quote is pasted
    // word for word from the Maps profile. Do not invent a testimonial.
    // review: {
    //   quote: "",
    //   author: "",
    //   month: "",
    // },
  },
  "hayden-id": {},
  "spirit-lake-id": {},
};
