/**
 * Confirmed business facts. Null means the claim must not render.
 * Fill these only after the owner confirms the value.
 *
 * License numbers stay null. Do not put a license number in this file.
 * 38+ is Ron's plumbing experience, not the age of the company.
 */
export type Facts = {
  /** Ron's years of plumbing experience. Never the company's age. */
  yearsInTrade: number | null;
  foundedYear: number | null;
  /** Relationship label. Rendered only when set. */
  ownersRelationship: string | null;
  licenseNumber: string | null;
  bonded: boolean | null;
  jobsCompleted: number | null;
  /** Response-time claim. Rendered only when set. */
  avgResponse: string | null;
  /** Shop phone accepts text messages. Null hides every Text us link. */
  texting: boolean | null;
  ron: {
    role: string | null;
  };
};

export const facts: Facts = {
  yearsInTrade: 38,
  foundedYear: 2006,
  ownersRelationship: "father and son",
  licenseNumber: null,
  bonded: true,
  jobsCompleted: null,
  avgResponse: null,
  texting: true,
  ron: {
    role: "Plumber",
  },
};

/** Confirmed text link. Rendered only when texting is true. */
export function textHref(): string | null {
  return facts.texting ? "sms:+12082903889" : null;
}

/** Brands the owner confirmed the shop installs. Names only, no logos. */
export const installedBrands = {
  waterHeaters: ["Ruud", "Rheem", "Bradford White", "Rinnai", "Navien"],
  pumps: ["Grundfos"],
  fixtures: ["Moen", "Delta", "Kohler", "Vigo", "Hansgrohe", "Kingston Brass"],
} as const;

function joinNames(names: readonly string[]): string {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/** Ron's experience. Null until yearsInTrade is set. */
export function plumbingExperiencePhrase(): string | null {
  if (facts.yearsInTrade == null) return null;
  return `${facts.yearsInTrade}+ years of plumbing experience`;
}

export function credentialBadge(): string {
  return facts.bonded ? "Licensed, insured & bonded" : "Licensed & insured";
}

export function credentialLabel(): string {
  return facts.bonded
    ? "Licensed, insured, and bonded"
    : "Licensed and insured";
}

export const waterHeaterBrandSentence = `We install ${joinNames(installedBrands.waterHeaters)} water heaters. The brand depends on the fuel, the space, and how the house uses hot water.`;

export const tanklessBrandSentence =
  "Tankless installs include Rinnai, Navien, Ruud, and Rheem.";

export const fixtureBrandSentence = `Fixture installs include ${joinNames(installedBrands.fixtures)}.`;

export const pumpBrandSentence =
  "Hydronic systems we install use Grundfos circulator pumps.";
