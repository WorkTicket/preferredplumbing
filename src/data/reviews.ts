import reviewsData from "./reviews.json";

export type Review = {
  author: string;
  town: string;
  date: string;
  rating: number;
  text: string;
  sourceUrl: string;
  sourceName: string;
};

export const reviews = reviewsData as Review[];

/** Index the reviews page, and show review blocks, only with a real set. */
export const reviewsIndexable = reviews.length >= 3;
