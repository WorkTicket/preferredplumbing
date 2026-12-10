import type { ReactNode } from "react";
import type { TownContent } from "@/content/towns";
import { FILLINS, type Fillin } from "@/content/towns/owner-fillins";
import type { Block } from "@/content/towns/types";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { CustomerReviews, LocalResources } from "./Authority";
import { BlogRichText, markdownToPlain } from "./BlogRichText";
import { QuoteForm } from "./QuoteForm";

const ALSO_SERVING = [
  { slug: "spirit-lake-id", name: "Spirit Lake" },
  { slug: "rathdrum-id", name: "Rathdrum" },
  { slug: "hayden-id", name: "Hayden" },
  { slug: "post-falls-id", name: "Post Falls" },
  { slug: "coeur-dalene-id", name: "Coeur d'Alene" },
] as const;

const STATE_NAME: Record<string, string> = {
  ID: "Idaho",
  WA: "Washington",
};

function blockVisible(block: Block, fill: Fillin): boolean {
  if (block.t !== "slot") return true;
  if (block.slot === "photo") return Boolean(fill.photo);
  if (block.slot === "job") return Boolean(fill.job);
  if (block.slot === "commercial") return Boolean(fill.commercial);
  return Boolean(fill.review);
}

function TownBlocks({ blocks, fill }: { blocks: Block[]; fill: Fillin }) {
  return blocks.map((block, index) => renderBlock(block, index, fill));
}

function renderBlock(block: Block, index: number, fill: Fillin): ReactNode {
  if (!blockVisible(block, fill)) return null;
  switch (block.t) {
    case "p":
      return <p key={index} dangerouslySetInnerHTML={{ __html: block.html }} />;
    case "quote":
      return (
        <blockquote
          key={index}
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      );
    case "ul":
    case "ol": {
      const Tag = block.t;
      return (
        <Tag key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              <span dangerouslySetInnerHTML={{ __html: item.html }} />
              {item.licenseSlot && fill.license
                ? ` Idaho license #${fill.license}.`
                : null}
            </li>
          ))}
        </Tag>
      );
    }
    case "slot":
      if (block.slot === "photo" && fill.photo) {
        return (
          <img
            key={index}
            className="town-photo"
            src={fill.photo.src}
            alt={fill.photo.alt}
            width={fill.photo.width}
            height={fill.photo.height}
            loading="lazy"
          />
        );
      }
      if (block.slot === "job" && fill.job)
        return <p key={index}>{fill.job}</p>;
      if (block.slot === "commercial" && fill.commercial) {
        return <p key={index}>{fill.commercial}</p>;
      }
      if (block.slot === "review" && fill.review) {
        return (
          <blockquote key={index} className="town-review">
            “{fill.review.quote}”
            <footer>
              — {fill.review.author}, {fill.review.month}, Google review
            </footer>
          </blockquote>
        );
      }
      return null;
  }
}

export function TownPage({ town }: { town: TownContent }) {
  const fill = FILLINS[town.slug] ?? {};
  const url = `${site.url}/locations/${town.slug}/`;
  const stateName = STATE_NAME[town.state] ?? town.state;
  const place = `${town.name}, ${stateName}`;
  const also = ALSO_SERVING.filter((item) => item.slug !== town.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            serviceType: "Plumbing",
            name: `Plumbing services in ${town.name}, ${town.state}`,
            url,
            provider: { "@id": `${site.url}/#business` },
            areaServed: {
              "@type": "City",
              name: town.name,
              containedInPlace: {
                "@type": "AdministrativeArea",
                name: stateName,
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: town.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: markdownToPlain(faq.a),
              },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${site.url}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Locations",
                item: `${site.url}/locations/`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: place,
                item: url,
              },
            ],
          },
        ]}
      />

      <section className="pagehero location-hero">
        <div className="wrap">
          <div className="bread">
            <a href="/">Home</a>
            <Icon name="arrow" />
            <a href="/locations/">Locations</a>
            <Icon name="arrow" />
            <span>{place}</span>
          </div>
          <div className="hero-grid">
            <div>
              <div className="eyebrow">Local plumbing service</div>
              <h1 className="seo-h1">{town.seo.h1}</h1>
              <div className="town-intro">
                <TownBlocks blocks={town.intro} fill={fill} />
              </div>
              <div className="actions">
                <a className="btn" href={site.phoneHref}>
                  Call {site.phone} <Icon name="phone" />
                </a>
                <a className="btn dark" href="#quote">
                  Get a free estimate <Icon name="arrow" />
                </a>
              </div>
            </div>
            <div className="location-visual">
              <div className="location-stamp" aria-hidden="true">
                <Icon name="pin" />
                <span>SERVING</span>
                <strong>{town.name}</strong>
                <small>{stateName}</small>
              </div>
              <img
                className="cutout"
                src="/Preferred-Plumbing-Hero-Images/locations.webp"
                alt={`Preferred Plumbing serving ${place}`}
                fetchPriority="high"
                width={1536}
                height={1024}
              />
            </div>
          </div>
        </div>
      </section>

      {town.sections.map((section) => {
        const visible = section.blocks.some((block) =>
          blockVisible(block, fill),
        );
        if (!visible) return null;
        return (
          <section key={section.id} id={section.id} className="section">
            <div className="wrap prose town-copy">
              <h2>{section.heading}</h2>
              <TownBlocks blocks={section.blocks} fill={fill} />
            </div>
          </section>
        );
      })}

      <LocalResources />
      <CustomerReviews place={town.name} />
      <section className="section wrap" id="faq">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">{town.name} plumbing FAQs</div>
            <h2>
              Local questions.
              <br />
              Clear answers.
            </h2>
          </div>
          <div>
            {town.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <BlogRichText text={faq.a} />
              </details>
            ))}
          </div>
        </div>
      </section>

      {town.cta ? (
        <section className="section tint">
          <div className="wrap prose town-copy">
            <h2>{town.cta.heading}</h2>
            <TownBlocks blocks={town.cta.blocks} fill={fill} />
          </div>
        </section>
      ) : null}

      <section className="section wrap">
        <div className="local-story-grid">
          <div>
            <div className="eyebrow">Free estimate</div>
            <h2>Get a {town.name} estimate.</h2>
            <p className="town-also">
              Also serving{" "}
              {also.map((item, index) => (
                <span key={item.slug}>
                  <a href={`/locations/${item.slug}/`}>{item.name}</a>
                  {index < also.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
          <aside className="svc-aside" aria-label={`${town.name} quote`}>
            <QuoteForm
              id="quote"
              heading={`Free quote in ${town.name}`}
              defaultTown={`${town.name}, ${town.state}`}
              formId={`quote_${town.slug}`}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
