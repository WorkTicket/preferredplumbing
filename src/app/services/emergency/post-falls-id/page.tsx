import type { Metadata } from "next";
import { ServiceTownPage } from "@/components/ServiceTownPage";
import {
  postFallsEmergency,
  postFallsEmergencySeo,
} from "@/content/service-towns/emergency-post-falls";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const path = "/services/emergency/post-falls-id/";

export const metadata: Metadata = seoMetadata(
  path,
  withSocialMetadata({
    title: { absolute: postFallsEmergencySeo.title },
    description: postFallsEmergencySeo.description,
    alternates: { canonical: path },
  }),
);

export default function Page() {
  return (
    <ServiceTownPage
      content={postFallsEmergency}
      description={postFallsEmergencySeo.description}
    />
  );
}
