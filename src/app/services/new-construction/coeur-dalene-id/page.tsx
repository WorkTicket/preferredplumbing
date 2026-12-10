import type { Metadata } from "next";
import { ServiceTownPage } from "@/components/ServiceTownPage";
import {
  coeurDaleneNewConstruction,
  coeurDaleneNewConstructionSeo,
} from "@/content/service-towns/new-construction-coeur-dalene";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const path = "/services/new-construction/coeur-dalene-id/";

export const metadata: Metadata = seoMetadata(
  path,
  withSocialMetadata({
    title: { absolute: coeurDaleneNewConstructionSeo.title },
    description: coeurDaleneNewConstructionSeo.description,
    alternates: { canonical: path },
  }),
);

export default function Page() {
  return (
    <ServiceTownPage
      content={coeurDaleneNewConstruction}
      description={coeurDaleneNewConstructionSeo.description}
    />
  );
}
