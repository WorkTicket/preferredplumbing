import { postFalls } from "./post-falls";
import { coeurDalene } from "./coeur-dalene";
import { rathdrum } from "./rathdrum";
import { hayden } from "./hayden";
import type { TownContent } from "./types";

export type { TownContent } from "./types";

export const TOWNS: TownContent[] = [postFalls, coeurDalene, rathdrum, hayden];
export const getTown = (slug: string) => TOWNS.find((t) => t.slug === slug);
export const TOWN_SLUGS = TOWNS.map((t) => t.slug);
