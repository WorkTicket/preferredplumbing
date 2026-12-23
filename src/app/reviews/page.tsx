import type { Metadata } from "next";
import { CustomerReviews, ReviewHelp } from "@/components/Authority";
import { PageHero } from "@/components/PageHero";
import { reviewsHero } from "@/data/hero-photos";
import { reviewsIndexable } from "@/data/reviews";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";

const description =
  "Reviews of Preferred Plumbing Solutions in Spirit Lake, Idaho. Real customer reviews will be listed here once they are on file. Call 208-290-3889.";

export const metadata: Metadata = seoMetadata(
  "/reviews/",
  withSocialMetadata({
    title: { absolute: "Customer Reviews | Spirit Lake Plumber" },
    description,
    alternates: { canonical: "/reviews/" },
    robots: reviewsIndexable ? undefined : { index: false, follow: true },
  }),
);

export default function Page() {
  return (
    <article>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Reviews" }]}
        eyebrow="Reviews"
        title="Customer reviews"
        background={reviewsHero}
        lede={
          <p>
            Only reviews a customer actually posted on a public site belong
            here, copied word for word. Until there are at least three, this
            page stays out of the index.
          </p>
        }
        primary={{ href: "/contact/" }}
      />
      {reviewsIndexable ? <CustomerReviews /> : <ReviewHelp />}
    </article>
  );
}
