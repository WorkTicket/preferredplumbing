import { FAQExplorer } from "@/components/FAQExplorer";
import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/faqs";
import { faqsHero } from "@/data/hero-photos";

export const metadata: Metadata = seoMetadata(
  "/faqs/",
  withSocialMetadata({
    title: "Frequently asked questions",
    description:
      "Frequently asked questions. Owner-operated plumbing in Spirit Lake and North Idaho. Contact Preferred Plumbing Solutions for a free estimate.",
    alternates: {
      canonical: "/faqs/",
    },
  }),
);

export default function Page() {
  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }}
      />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Common questions" }]}
        eyebrow="Common questions"
        title={seoH1("/faqs/") ?? "Plumbing FAQs"}
        background={faqsHero}
        lede={
          <p>
            Practical answers about our services, estimates, scheduling, and
            plumbing in North Idaho.
          </p>
        }
        primary={{ href: "/contact/" }}
      />
      <FAQExplorer />
      <section className={"cta-band"}>
        <div className={"wrap"}>
          <div>
            <div className={"eyebrow cyan"}>{"Let’s get it handled."}</div>
            <h2>{"Still have a question?"}</h2>
            <p>
              {
                "Give our family a call. We’re happy to talk through your project."
              }
            </p>
          </div>
          <a className={"btn"} href={"/contact/"}>
            {"Request a free estimate "}
            <Icon name="arrow" />
          </a>
        </div>
      </section>
    </article>
  );
}
