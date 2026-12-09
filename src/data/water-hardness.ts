import hardnessData from "./water-hardness.json";

export type HardnessRow = {
  town: string;
  slug: string;
  system: string;
  hardnessMgL: number;
  reportYear: string;
  sourceUrl: string;
  sourceLabel: string;
};

/** Grains per gallon from mg/L, rounded to 0.1. One grain is 17.1 mg/L. */
export function grainsPerGallon(mgPerL: number): number {
  return Math.round((mgPerL / 17.1) * 10) / 10;
}

export const hardnessChecked = hardnessData.checked;

export const hardnessRows: (HardnessRow & { grainsPerGallon: number })[] =
  hardnessData.rows.map((row) => ({
    ...row,
    grainsPerGallon: grainsPerGallon(row.hardnessMgL),
  }));
