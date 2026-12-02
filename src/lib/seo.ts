import type { Metadata } from "next";
import seoMap from "@/data/seo-map.json";

type SeoEntry = {
  title: string;
  description: string;
  h1: string | null;
};

const SEO_MAP = seoMap as Record<string, SeoEntry>;

/** Normalise "/locations/hayden-id" → "/locations/hayden-id/". */
export function normalizePath(pathname: string): string {
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function getSeo(pathname: string): SeoEntry | undefined {
  return SEO_MAP[normalizePath(pathname)];
}

/** Visible H1 from the title map, when that page has one. */
export function seoH1(pathname: string): string | undefined {
  const h1 = getSeo(pathname)?.h1;
  return h1 ?? undefined;
}

/**
 * Apply the title/description map. `title.absolute` skips the layout template
 * so blog titles are not cut off at 60 characters mid-phrase.
 */
export function seoMetadata(pathname: string, fallback: Metadata = {}): Metadata {
  const entry = getSeo(pathname);
  if (!entry) return fallback;
  return {
    ...fallback,
    title: { absolute: entry.title },
    description: entry.description,
    openGraph: {
      ...(fallback.openGraph ?? {}),
      title: entry.title,
      description: entry.description,
    },
    twitter: {
      ...(fallback.twitter ?? {}),
      title: entry.title,
      description: entry.description,
    },
  };
}
