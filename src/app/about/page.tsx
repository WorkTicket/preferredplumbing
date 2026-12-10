import type { Metadata } from "next";
import { aboutSections } from "@/content/about-copy";
import { BlogRichText } from "@/components/BlogRichText";
import {
  CredentialsBlock,
  hunterPhotoSrc,
  ProfileLinks,
  RonBlock,
} from "@/components/Authority";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { credentialLabel, facts } from "@/data/facts";
import { site } from "@/data/site";
import {
  breadcrumbList,
  HUNTER_ID,
  hunterPersonNode,
} from "@/lib/schema";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(
  "/about/",
  withSocialMetadata({
    title: { absolute: "About Preferred Plumbing | Spirit Lake, ID Plumbers" },
    description:
      "Owner-operated plumber in Spirit Lake, Idaho. Hunter Norris runs Preferred Plumbing Solutions for repairs, heat, and new work. Call 208-290-3889.",
    alternates: { canonical: "/about/" },
  }),
);

export default function Page() {
  const photo = hunterPhotoSrc();
  const url = `${site.url}/about/`;
  const h1 = seoH1("/about/") ?? "About Preferred Plumbing in Spirit Lake";

  return (
    <>
      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "About", path: "/about/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": ["AboutPage", "ProfilePage"],
            "@id": `${url}#page`,
            url,
            name: h1,
            mainEntity: { "@id": HUNTER_ID },
            about: hunterPersonNode(),
          },
        ]}
      />
      <section className="pagehero">
        <div className="wrap">
          <div className="bread">
            <a href="/">Home</a>
            <Icon name="arrow" />
            <span>About</span>
          </div>
          <div className="eyebrow">About Preferred</div>
          <h1 className="seo-h1">{h1}</h1>
          <p>
            Locally owned plumbing, radiant heat, and repairs from Spirit Lake.
            Free estimates. Sunday through Friday, 7am to 5pm.
          </p>
        </div>
      </section>
      {aboutSections.map((section) => (
        <section className="section wrap guide-prose" key={section.id} id={section.id}>
          <h2>{section.heading}</h2>
          {section.id === "who" ? (
            <>
              {photo ? (
                <img
                  src={photo}
                  alt="Hunter Norris, owner of Preferred Plumbing Solutions"
                  width={960}
                  height={640}
                />
              ) : null}
              <p>
                <strong>Hunter Norris</strong>, owner and licensed plumber.
              </p>
              <RonBlock />
            </>
          ) : null}
          {section.id === "how" && facts.bonded ? (
            <p>The company is {credentialLabel().toLowerCase()}.</p>
          ) : null}
          {section.paragraphs.map((paragraph) => (
            <BlogRichText key={paragraph} text={paragraph} />
          ))}
        </section>
      ))}
      <CredentialsBlock />
      <ProfileLinks />
      <QuoteBand
        id="quote-end"
        formId="quote_about"
        title="Tell us what you need."
        lede="Call 208-290-3889 Sunday through Friday, 7am to 5pm, or send the form. Saturday is closed. Estimates are free."
        heading="Request a free estimate"
      />
    </>
  );
}
