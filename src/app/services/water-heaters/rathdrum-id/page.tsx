import type { Metadata } from "next";
import { RathdrumWaterHeaterPage } from "@/components/RathdrumWaterHeaterPage";
import { rathdrumWaterHeatersSeo } from "@/content/rathdrum-water-heaters";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const path = "/services/water-heaters/rathdrum-id/";

export const metadata: Metadata = seoMetadata(
  path,
  withSocialMetadata({
    title: { absolute: rathdrumWaterHeatersSeo.title },
    description: rathdrumWaterHeatersSeo.description,
    alternates: { canonical: path },
  }),
);

export default function Page() {
  return <RathdrumWaterHeaterPage />;
}
