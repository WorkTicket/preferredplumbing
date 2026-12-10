import { FAQExplorer } from "@/components/FAQExplorer";
import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/faqs";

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
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Common questions" }]}
        eyebrow="Common questions"
        title={seoH1("/faqs/") ?? "Plumbing FAQs"}
        lede={
          <p>
            Practical answers about our services, estimates, scheduling, and
            plumbing in North Idaho.
          </p>
        }
        primary={{
          href: "/contact/",
          label: (
            <>
              Get a free estimate <Icon name="arrow" />
            </>
          ),
        }}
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
    </>
  );
}
