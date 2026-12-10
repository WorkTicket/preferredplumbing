import { notFound } from "next/navigation";
import { servicePages } from "@/data/service-pages";
import { serviceDepth } from "@/data/service-depth";
import { services } from "@/data/services";
import { projectPhotos, type ProjectPhoto } from "@/data/gallery";
import { locations } from "@/data/locations";
import { emergencyChecklist, serviceCoverage } from "@/data/service-coverage";
import { getPostsForService } from "@/data/blog";
import { credentialBadge } from "@/data/facts";
import { site } from "@/data/site";
import { seoH1 } from "@/lib/seo";
import { BlogPostCard } from "./BlogPostCard";
import { BlogRichText, markdownToPlain } from "./BlogRichText";
import { QuoteBand, quoteIssueForService } from "./QuoteBand";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { ProjectGallery } from "./ProjectGallery";
import { ServiceCards } from "./ServiceCards";

const stepText = [
  "Tell us about the property, the problem, and what you want to achieve.",
  "We discuss the scope, practical options, and what the existing setup means for the job.",
  "Confirm the estimate and scheduling with our owner-operated team.",
];

const portraitHeroSizes: Record<string, [number, number]> = {
  "bathroom-remodels": [1312, 1199],
  "kitchen-remodels": [1312, 1199],
  "water-heaters": [1024, 1536],
  "water-softeners": [1312, 1199],
};

const serviceH1: Record<string, string> = {
  emergency: "Emergency Plumbing in North Idaho",
  "radiant-heat": "Hydronic Radiant Floor Heating for North Idaho Homes",
  "heated-driveways": "Hydronic Heated Driveway Installation in North Idaho",
  commercial: "Commercial Plumbing in North Idaho",
  "new-construction": "New Construction Plumbing in North Idaho",
};

function findPhoto(stem: string): ProjectPhoto {
  const photo = projectPhotos.find(
    (p) =>
      p.src === `/assets/real-${stem}.webp` ||
      p.src === `/assets/real-${stem}-1.webp`,
  );
  if (!photo) throw new Error(`Missing project photo: ${stem}`);
  return photo;
}

export function ServicePage({ slug }: { slug: string }) {
  const page = servicePages[slug];
  const service = services.find((s) => s.slug === slug);
  const depth = serviceDepth[slug];
  if (!page || !service || !depth) notFound();

  const url = `${site.url}/services/${slug}/`;
  const heroImage = `/Preferred-Plumbing-Hero-Images/${slug}.webp`;
  const [heroWidth, heroHeight] = portraitHeroSizes[slug] ?? [1536, 1024];
  const photos = [...new Set(page.photos)].map(findPhoto);
  const coverage = serviceCoverage[slug];
  const h1 = seoH1(`/services/${slug}/`) || serviceH1[slug] || service.title;
  const ctaLabel = page.ctaLabel || "Request an estimate";
  const quoteHref = "#quote-end";
  const quoteIssue = quoteIssueForService(slug);
  const heroPrimaryHref = page.estimateFirst ? quoteHref : site.phoneHref;
  const heroPrimaryLabel = page.estimateFirst ? ctaLabel : `Call ${site.phone}`;
  const heroPrimaryIcon = page.estimateFirst ? "arrow" : "phone";
  const heroSecondaryHref = page.estimateFirst ? site.phoneHref : quoteHref;
  const heroSecondaryLabel = page.estimateFirst
    ? `Call ${site.phone}`
    : page.ctaLabel || "Get a free quote";
  const heroSecondaryIcon = page.estimateFirst ? "phone" : "arrow";
  const relatedPosts = getPostsForService(`/services/${slug}`, 3);
  const areaServed = coverage
    ? coverage.cities.map((city) => {
        const location = locations.find((item) => item.slug === city.slug);
        return {
          "@type": "City" as const,
          name: location ? `${location.city}, ${location.state}` : city.slug,
        };
      })
    : ["North Idaho", "Eastern Washington"];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: h1,
            description: service.description,
            url,
            serviceType: service.title,
            provider: { "@id": `${site.url}/#business` },
            areaServed,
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
                name: "Services",
                item: `${site.url}/services/`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: service.title,
                item: url,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: markdownToPlain(f.a) },
            })),
          },
        ]}
      />

      <section className="pagehero svc-hero">
        <div className="wrap">
          <div className="bread">
            <a href="/">Home</a>
            <Icon name="arrow" />
            <a href="/services/">Services</a>
            <Icon name="arrow" />
            <span>{service.title}</span>
          </div>
          <div className="hero-grid">
            <div>
              <h1 className="seo-h1">{h1}</h1>
              <p className="seo-kicker">
                <span className="cyan">Done right.</span>
              </p>
              <p>{page.lead}</p>
              <div className="actions">
                <a className="btn" href={heroPrimaryHref}>
                  {heroPrimaryLabel} <Icon name={heroPrimaryIcon} />
                </a>
                <a className="btn white" href={heroSecondaryHref}>
                  {heroSecondaryLabel} <Icon name={heroSecondaryIcon} />
                </a>
              </div>
              {slug === "emergency" && (
                <div className="svc-emergency-list">
                  <h2 className="svc-label">What counts as an emergency</h2>
                  <ul className="svc-checks">
                    {emergencyChecklist.map((item) => (
                      <li key={item}>
                        <Icon name="check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <img
              className="cutout"
              src={heroImage}
              alt={`${service.title} in North Idaho`}
              fetchPriority="high"
              width={heroWidth}
              height={heroHeight}
            />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="svc-intro">
          <div>
            <h2 className="svc-h2">{page.introHeading}</h2>
            {page.intro.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
          </div>
          <aside className="svc-aside" aria-label={ctaLabel}>
            <h3>{ctaLabel}</h3>
            <p>Describe the job and we’ll talk through the scope.</p>
            <a className="btn" href={quoteHref}>
              {ctaLabel} <Icon name="arrow" />
            </a>
            <a className="svc-aside-phone" href={site.phoneHref}>
              <Icon name="phone" />
              {site.phone}
            </a>
            <ul>
              <li>
                <Icon name="shield" /> {credentialBadge()}
              </li>
              <li>
                <Icon name="users" /> Owner-operated
              </li>
              <li>
                <Icon name="clock" /> Sun–Fri, 7am–5pm
              </li>
            </ul>
            <p className="svc-aside-areas">
              Serving {locations.length} towns across North Idaho and Eastern
              Washington. <a href="/locations/">See locations</a>
            </p>
          </aside>
        </div>
      </section>

      {page.sections?.map((section) => (
        <section key={section.id} id={section.id} className="section">
          <div className="wrap prose town-copy">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
          </div>
        </section>
      ))}

      {coverage && (
        <section
          className="section tint"
          id={coverage.heading
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")}
        >
          <div className="wrap">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">Cities we cover</div>
                <h2 className="svc-h2">{coverage.heading}</h2>
                <p>{coverage.intro}</p>
              </div>
            </div>
            <ul className="svc-coverage">
              {coverage.cities.map((city) => {
                const location = locations.find(
                  (item) => item.slug === city.slug,
                );
                if (!location) return null;
                const label =
                  city.linkLabel ??
                  `${location.city}, ${location.state === "Idaho" ? "ID" : "WA"}`;
                return (
                  <li key={city.slug}>
                    <a href={city.href ?? `/locations/${city.slug}/`}>
                      {label}
                    </a>
                    {city.keepLocation ? (
                      <>
                        {" "}
                        <a href={`/locations/${city.slug}/`}>
                          {location.city} location page
                        </a>
                      </>
                    ) : null}
                    <span>{city.blurb}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="section wrap">
        <h2 className="svc-h2">{page.featuresHeading}</h2>
        <div className="svc-features">
          {page.features.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section tint"
        id={
          slug === "heated-driveways"
            ? "what-the-driveway-estimate-needs"
            : undefined
        }
      >
        <div className="wrap">
          <div className="svc-process">
            <div>
              <h2 className="svc-h2">{depth.title}</h2>
              <p>{depth.lead}</p>
              <h3 className="svc-label">Signs it’s time to call</h3>
              <ul className="svc-checks">
                {depth.signals.map((signal) => (
                  <li key={signal}>
                    <Icon name="check" />
                    {signal}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="svc-label">How it works</h3>
              <ol className="svc-steps">
                {depth.steps.map((step, index) => (
                  <li key={step}>
                    <h4>{step}</h4>
                    <p>{depth.stepDetails?.[index] || stepText[index]}</p>
                  </li>
                ))}
              </ol>
              <div className="svc-ready">
                <h3 className="svc-label">Helpful to have ready</h3>
                <ul className="svc-checks">
                  {depth.prep.map((item) => (
                    <li key={item}>
                      <Icon name="check" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {photos.length >= 2 ? (
        <section className="section wrap">
          <div className="sectionhead">
            <div>
              <h2>
                Recent work
                <br />
                from the field.
              </h2>
            </div>
            <a href="/gallery/" className="btn dark">
              Full project gallery <Icon name="camera" />
            </a>
          </div>
          <ProjectGallery items={photos} />
        </section>
      ) : (
        <section className="svc-photo-bar">
          <div className="wrap">
            <p>
              See recent Preferred projects from across North Idaho in our
              project gallery.
            </p>
            <a href="/gallery/" className="btn dark">
              View the gallery <Icon name="camera" />
            </a>
          </div>
        </section>
      )}

      <section className="section tint">
        <div className="wrap">
          <div className="faq-grid">
            <div>
              <h2>
                Before we
                <br />
                get started.
              </h2>
            </div>
            <div>
              {page.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <BlogRichText text={item.a} />
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Guides</div>
              <h2>Related reading.</h2>
            </div>
            <a href="/blog/" className="btn dark">
              All guides <Icon name="arrow" />
            </a>
          </div>
          <div className="blog-grid">
            {relatedPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {page.related.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <div className="sectionhead">
              <div>
                <h2>Related services.</h2>
              </div>
              <a href="/services/" className="btn dark">
                All services <Icon name="arrow" />
              </a>
            </div>
            <ServiceCards slugs={page.related} avoid={[heroImage]} />
          </div>
        </section>
      )}

      <QuoteBand
        id="quote-end"
        formId={`quote_service_${slug}_end`}
        title="Let’s talk about your project."
        lede="Tell us what you need. We’ll help you work out the next step."
        heading="Send the details"
        defaultIssue={quoteIssue}
      />
    </>
  );
}
