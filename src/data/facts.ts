/**
 * Confirmed business facts. Null means the claim must not render.
 * Fill these only after the owner confirms the value.
 */
export type Facts = {
  yearsInTrade: number | null;
  foundedYear: number | null;
  /** Relationship label. Rendered only when set. */
  ownersRelationship: string | null;
  licenseNumber: string | null;
  bonded: boolean | null;
  jobsCompleted: number | null;
  /** Response-time claim. Rendered only when set. */
  avgResponse: string | null;
  ron: {
    role: string | null;
  };
};

export const facts: Facts = {
  yearsInTrade: null,
  foundedYear: null,
  ownersRelationship: null,
  licenseNumber: null,
  bonded: null,
  jobsCompleted: null,
  avgResponse: null,
  ron: {
    role: null,
  },
};
