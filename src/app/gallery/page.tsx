import { ProjectStory } from "@/components/EditorialSections";
import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { GalleryExplorer } from "@/components/ProjectGallery";
import { galleryHero } from "@/data/hero-photos";

export const metadata: Metadata = seoMetadata(
  "/gallery/",
  withSocialMetadata({
    title: "Project gallery",
    description:
      "Project gallery. Owner-operated plumbing in Spirit Lake and North Idaho. Contact Preferred Plumbing Solutions for a free estimate.",
    alternates: {
      canonical: "/gallery/",
    },
  }),
);

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Our project gallery" },
        ]}
        eyebrow="Our project gallery"
        title={seoH1("/gallery/") ?? "Plumbing project gallery"}
        background={galleryHero}
        lede={
          <p>
            From rough-in to the final fixture, explore Preferred’s work across
            North Idaho.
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
      <GalleryExplorer />
      <ProjectStory />
      <section className={"cta-band"}>
        <div className={"wrap"}>
          <div>
            <div className={"eyebrow cyan"}>{"Let’s get it handled."}</div>
            <h2>{"Got a project in mind?"}</h2>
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
