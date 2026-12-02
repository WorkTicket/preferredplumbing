import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/LocationPage";
import { TownPage } from "@/components/TownPage";
import { getTown } from "@/content/towns";
import { publishedLocations } from "@/data/locations";
import { locationMetadata, withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedLocations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = publishedLocations.find((item) => item.slug === slug);
  if (!location) notFound();
  const town = getTown(location.slug);
  if (town) {
    return seoMetadata(
      `/locations/${town.slug}/`,
      withSocialMetadata({
        title: { absolute: town.seo.title },
        description: town.seo.description,
        alternates: { canonical: `/locations/${town.slug}/` },
      }),
    );
  }
  return locationMetadata(location.city, location.state, location.slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const town = getTown(slug);
  if (town) return <TownPage town={town} />;
  return <LocationPage slug={slug} />;
}
