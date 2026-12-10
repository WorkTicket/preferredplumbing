import type { Metadata } from "next";
import { ServiceTownPage } from "@/components/ServiceTownPage";
import {
  sandpointWaterHeaters,
  sandpointWaterHeatersSeo,
} from "@/content/service-towns/water-heaters-sandpoint";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const path = "/services/water-heaters/sandpoint-id/";

export const metadata: Metadata = seoMetadata(
  path,
  withSocialMetadata({
    title: { absolute: sandpointWaterHeatersSeo.title },
    description: sandpointWaterHeatersSeo.description,
    alternates: { canonical: path },
  }),
);

export default function Page() {
  return (
    <ServiceTownPage
      content={sandpointWaterHeaters}
      description={sandpointWaterHeatersSeo.description}
    />
  );
}
