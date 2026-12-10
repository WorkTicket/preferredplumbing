import type { Metadata } from "next";
import { aboutAreas, aboutWho, aboutWork } from "@/content/about-copy";
import { FamilyStandard } from "@/components/EditorialSections";
import { ProfileLinks, RonBlock } from "@/components/Authority";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import { credentialLabel, facts, textHref } from "@/data/facts";
import { site } from "@/data/site";
import { breadcrumbList, HUNTER_ID, hunterPersonNode } from "@/lib/schema";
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
  const url = `${site.url}/about/`;
  const h1 = seoH1("/about/") ?? "About Preferred Plumbing in Spirit Lake";
  const sms = textHref();
  const how = [
    {
      icon: "users" as const,
      title: "Owners on the tools.",
      text: "You talk with the people doing the work, from the first call through the day on site.",
    },
    {
      icon: "shield" as const,
      title: "A name behind the work.",
      text: facts.bonded
        ? `${credentialLabel()}. We pull permits when the work requires them and we meet the inspector. We do not publish a license number.`
        : "We pull permits when the work requires them and we meet the inspector. We do not publish a license number.",
    },
    {
      icon: "pin" as const,
      title: "Built for this place.",
      text: "Free estimates. We explain the job and the cost before tools come out of the truck.",
    },
  ];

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
          <div className="hero-grid">
            <div>
              <div className="eyebrow">About Preferred</div>
              <h1 className="seo-h1">{h1}</h1>
              <p>
                Locally owned plumbing, radiant heat, and repairs from Spirit
                Lake. Free estimates. Sunday through Friday, 7am to 5pm.
                {facts.ownersRelationship && facts.foundedYear
                  ? ` Father-and-son shop, in business since ${facts.foundedYear}.`
                  : ""}
              </p>
              <div className="actions hero-actions">
                <a className="btn" href="#quote-end">
                  Get a free estimate <Icon name="arrow" />
                </a>
                <div className="hero-secondary">
                  <a className="hero-outline" href="tel:+12082903889">
                    <Icon name="phone" />
                    <span>{site.phone}</span>
                  </a>
                  {sms ? (
                    <a className="hero-outline" href={sms}>
                      <Icon name="message" />
                      <span>Text us</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
            <img
              className="cutout"
              src="/Preferred-Plumbing-Hero-Images/about.webp"
              alt="Preferred Plumbing Solutions family plumbing team"
              fetchPriority="high"
              width={1536}
              height={1024}
            />
          </div>
        </div>
      </section>

      <FamilyStandard />

      <section className="section wrap" id="who">
        <div className="split">
          <div>
            <div className="eyebrow">Who answers the phone</div>
            <h2>
              Good work.
              <br />
              Good people.
            </h2>
            <RonBlock />
            {aboutWho.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="visual">
            <ResponsiveImg
              className="largephoto"
              src="/assets/hunter-about.webp"
              alt="Hunter Norris of Preferred Plumbing Solutions working on a radiant heating manifold"
              width={960}
              height={640}
              widths={[480, 960]}
              sizes="(max-width: 720px) 92vw, 520px"
            />
            <div className="image-caption">
              <b>Hunter Norris.</b>
              Owner and licensed plumber.
            </div>
          </div>
        </div>
      </section>

      <section className="project-story" id="work">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow cyan">What we do</div>
              <h2>
                The work.
                <br />
                The heat.
              </h2>
            </div>
            <p>
              Planned installs and everyday repairs. The{" "}
              <a href="/services/">services list</a> has the page for each job,
              including drains, sewer, water lines, gas, and septic.
            </p>
          </div>
          <div className="project-story-grid">
            {aboutWork.map((item) => (
              <article key={item.href}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={800}
                  loading="lazy"
                />
                <div>
                  <Icon name={item.icon} />
                  <h3>
                    <a href={item.href}>{item.title}</a>
                  </h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint" id="how">
        <div className="wrap grid3">
          {how.map((item) => (
            <article className="feature" key={item.title}>
              <span className="service-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="area">
        <div className="sectionhead">
          <div>
            <div className="eyebrow">Service area</div>
            <h2>
              From Spirit Lake.
              <br />
              Across the Panhandle.
            </h2>
          </div>
          <p>
            The full list is on the <a href="/locations/">service area page</a>.
            Bayview is in the area and does not have its own town page. If your
            town is not linked, call and we will say whether we can make the
            trip. The{" "}
            <a href="/guides/frozen-pipes-north-idaho/">frozen pipe guide</a>{" "}
            covers closing a house before a cold snap.
          </p>
        </div>
        <div className="grid3">
          {aboutAreas.map((group) => (
            <article className="feature" key={group.heading}>
              <h3>{group.heading}</h3>
              <ul className="resource-links">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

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
