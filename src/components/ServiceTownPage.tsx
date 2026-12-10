import type { ServiceTownContent } from "@/content/service-towns/types";
import { serviceHeroPhoto } from "@/data/hero-photos";
import { site } from "@/data/site";
import { seoH1 } from "@/lib/seo";
import { BlogRichText } from "./BlogRichText";
import { PageHero } from "./PageHero";
import { JsonLd } from "./JsonLd";
import { QuoteForm } from "./QuoteForm";

export function ServiceTownPage({
  content,
  description,
}: {
  content: ServiceTownContent;
  description: string;
}) {
  const url = `${site.url}${content.path}`;
  const h1 =
    seoH1(content.path) || content.breadcrumb.at(-1)?.name || content.city;
  const quoteIssue = content.serviceType.toLowerCase().includes("water heater")
    ? "water-heater"
    : "new-construction";
  const formId = `quote_${content.path.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "")}`;
  const [heroLead, ...moreIntro] = content.intro;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: h1,
            description,
            serviceType: content.serviceType,
            url,
            provider: { "@id": `${site.url}/#business` },
            areaServed: {
              "@type": "City",
              name: content.city,
              containedInPlace: {
                "@type": "AdministrativeArea",
                name: content.stateName,
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: content.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: content.breadcrumb.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.name,
              item: crumb.href ? `${site.url}${crumb.href}` : url,
            })),
          },
        ]}
      />

      <PageHero
        crumbs={content.breadcrumb.map((crumb) => ({
          href: crumb.href,
          label: crumb.name,
        }))}
        eyebrow={content.eyebrow}
        title={h1}
        background={serviceHeroPhoto(
          quoteIssue === "water-heater" ? "water-heaters" : "new-construction",
        )}
        lede={
          <div className="town-intro">
            <BlogRichText text={heroLead} />
          </div>
        }
        primary={{ href: "#quote" }}
      />

      {moreIntro.length ? (
        <section className="section">
          <div className="wrap prose town-copy">
            {moreIntro.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
          </div>
        </section>
      ) : null}

      {content.hoursNote ? (
        <section className="section">
          <div className="wrap prose town-copy">
            <p>
              <strong>Hours, straight up:</strong> Sunday through Friday,
              7am–5pm. Closed Saturday. We are not an overnight service. Call{" "}
              <a href={site.phoneHref}>{site.phone}</a> while we are open and we
              will tell you honestly when a visit can happen.
            </p>
          </div>
        </section>
      ) : null}

      {content.sections.map((section) => (
        <section key={section.id} id={section.id} className="section">
          <div className="wrap prose town-copy">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
            {section.bullets?.length ? (
              section.ordered ? (
                <ol>
                  {section.bullets.map((item) => (
                    <li key={item}>
                      <BlogRichText text={item} />
                    </li>
                  ))}
                </ol>
              ) : (
                <ul>
                  {section.bullets.map((item) => (
                    <li key={item}>
                      <BlogRichText text={item} />
                    </li>
                  ))}
                </ul>
              )
            ) : null}
            {section.links?.length ? (
              <ul>
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}

      <section className="section wrap">
        <div className="local-story-grid">
          <div>
            <div className="eyebrow">Free estimate</div>
            <h2>Request a {content.city} estimate.</h2>
            <p>
              Tell us about the {content.city} job. We follow up during business
              hours. Photos and a PDF can also go through the{" "}
              <a href="/contact/">contact form</a>.
            </p>
          </div>
          <aside className="svc-aside" aria-label={`${content.city} quote`}>
            <QuoteForm
              id="quote"
              heading={`Free quote in ${content.city}`}
              defaultTown={`${content.city}, ${content.region}`}
              defaultIssue={quoteIssue}
              formId={formId}
            />
          </aside>
        </div>
      </section>

      <section className="section wrap" id="faq">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">{content.eyebrow} FAQs</div>
            <h2>
              Local questions.
              <br />
              Clear answers.
            </h2>
          </div>
          <div className="town-copy">
            {content.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap prose town-copy">
          <h2>Related</h2>
          <ul>
            {content.related.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
