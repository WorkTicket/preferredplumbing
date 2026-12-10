import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { servicesHubHero } from "@/data/hero-photos";

export const metadata: Metadata = seoMetadata(
  "/services/",
  withSocialMetadata({
    title: "Plumbing Services",
    description:
      "Emergency plumbing, water heaters, drains, radiant heat, heated driveways, septic, and new construction. Free estimates — call 208-290-3889.",
    alternates: {
      canonical: "/services/",
    },
  }),
);

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Our services" }]}
        eyebrow="Our services"
        title={seoH1("/services/") ?? "Plumbing services"}
        background={servicesHubHero}
        lede={
          <p>
            All the plumbing expertise your home or business needs, from one
            owner-operated team.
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
      <ServicesExplorer />
      <section className={"cta-band"}>
        <div className={"wrap"}>
          <div>
            <div className={"eyebrow cyan"}>{"Let’s get it handled."}</div>
            <h2>{"Your plumbing. Let's get it handled."}</h2>
            <p>
              {"Tell us what you need. We’ll help you work out the next step."}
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
