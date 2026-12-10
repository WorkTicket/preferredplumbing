import type { Metadata } from "next";
import { ServiceTownPage } from "@/components/ServiceTownPage";
import {
  rathdrumNewConstruction,
  rathdrumNewConstructionSeo,
} from "@/content/service-towns/new-construction-rathdrum";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const path = "/services/new-construction/rathdrum-id/";

export const metadata: Metadata = seoMetadata(
  path,
  withSocialMetadata({
    title: { absolute: rathdrumNewConstructionSeo.title },
    description: rathdrumNewConstructionSeo.description,
    alternates: { canonical: path },
  }),
);

export default function Page() {
  return (
    <ServiceTownPage
      content={rathdrumNewConstruction}
      description={rathdrumNewConstructionSeo.description}
    />
  );
}
