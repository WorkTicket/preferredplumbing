import { notFound } from "next/navigation";
import { getPostsForArea } from "@/data/blog";
import { locations } from "@/data/locations";
import { credentialBadge } from "@/data/facts";
import { site } from "@/data/site";
import { seoH1 } from "@/lib/seo";
import { BlogPostCard } from "./BlogPostCard";
import { BlogRichText } from "./BlogRichText";
import { EstimateForm } from "./EstimateForm";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { CustomerReviews, LocalResources } from "./Authority";
import { ServiceCards } from "./ServiceCards";

const featuredServices = [
  "radiant-heat",
  "heated-driveways",
  "new-construction",
  "emergency",
  "water-heaters",
  "drain-cleaning",
] as const;

export function LocationPage({ slug }: { slug: string }) {
  const location = locations.find((item) => item.slug === slug);
  if (!location) notFound();
  const name = `${location.city}, ${location.state}`;
  const url = `${site.url}/locations/${location.slug}/`;
  const stateAbbr = location.state === "Idaho" ? "ID" : "WA";
  const heading =
    seoH1(`/locations/${location.slug}/`) ??
    `Plumber in ${location.city}, ${stateAbbr}`;
  const relatedPosts = getPostsForArea(`/locations/${location.slug}`, 3);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: `Plumbing services in ${name}`,
            serviceType: "Residential and commercial plumbing",
            description: location.intro[0],
            url,
            provider: { "@id": `${site.url}/#business` },
            areaServed: { "@type": "City", name: location.city },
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
                name: name,
                item: url,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: location.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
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
            <span>{name}</span>
          </div>
          <div className="hero-grid">
            <div>
              <div className="eyebrow">Local plumbing service</div>
              <h1 className="seo-h1">{heading}</h1>
              <p>{location.intro[0]}</p>
              <div className="actions">
                <a className="btn" href={site.phoneHref}>
                  Call {site.phone} <Icon name="phone" />
                </a>
                <a className="btn dark" href="#estimate">
                  Get a free estimate <Icon name="arrow" />
                </a>
              </div>
            </div>
            <div className="location-visual">
              <div className="location-stamp" aria-hidden="true">
                <Icon name="pin" />
                <span>SERVING</span>
                <strong>{location.city}</strong>
                <small>{location.state}</small>
              </div>
              <img
                className="cutout"
                src="/Preferred-Plumbing-Hero-Images/locations.webp"
                alt={`Preferred Plumbing serving ${name}`}
                fetchPriority="high"
                width={1536}
                height={1024}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="hub-trust" aria-label={`Why ${location.city} calls Preferred`}>
        <div className="wrap">
          <ul>
            {(
              [
                ["pin", "Spirit Lake based", "Regional owner-operated service"],
                ["shield", credentialBadge(), "Careful, code-compliant work"],
                ["check", "Free estimates", "Clear scope before work starts"],
                ["clock", "Sun–Fri, 7am–5pm", "Closed Saturday"],
              ] as const
            ).map(([icon, title, note]) => (
              <li key={title}>
                <Icon name={icon} />
                <span>
                  <b>{title}</b>
                  <small>{note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap">
        <div className="local-story-grid">
          <div className="local-story">
            <div>
              <div className="eyebrow">Plumbing built for the region</div>
              <h2>
                {location.city} service.
                <br />
                <span style={{ color: "#078ac9" }}>Practical local planning.</span>
              </h2>
            </div>
            <div>
              {location.intro.map((paragraph) => (
                <BlogRichText key={paragraph} text={paragraph} />
              ))}
            </div>
          </div>
          <aside className="svc-aside" id="estimate" aria-label={`${location.city} estimate`}>
            <h3>Get a {location.city} estimate</h3>
            <p>Tell us what failed, where, and what timing you need.</p>
            <EstimateForm />
            <a className="svc-aside-phone" href={site.phoneHref}>
              <Icon name="phone" />
              {site.phone}
            </a>
          </aside>
        </div>
      </section>

      <LocalResources />
      <CustomerReviews place={location.city} />
      <section className="section tint">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Services in {location.city}</div>
              <h2>
                Repairs, replacements,
                <br />
                and complete projects.
              </h2>
            </div>
            <a className="btn dark" href="/services/">
              All services <Icon name="arrow" />
            </a>
          </div>
          <ul className="location-service-links">
            <li>
              <a href="/services/radiant-heat/">
                Hydronic radiant floor heating in {location.city}
              </a>
            </li>
            <li>
              <a href="/services/heated-driveways/">
                Heated driveway installs near {location.city}
              </a>
            </li>
            <li>
              <a href="/services/new-construction/">
                New construction plumbing in {location.city}
              </a>
            </li>
            <li>
              <a href="/services/emergency/">
                Emergency plumbing in {location.city}
              </a>
            </li>
            <li>
              <a href="/services/water-heaters/">
                Water heater repair in {location.city}
              </a>
            </li>
            <li>
              <a href="/services/drain-cleaning/">
                Drain cleaning in {location.city}
              </a>
            </li>
          </ul>
          <ServiceCards slugs={[...featuredServices]} />
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Local guides</div>
              <h2>Reading for {location.city}.</h2>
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

      <section className="section wrap">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">{location.city} plumbing FAQs</div>
            <h2>
              Local questions.
              <br />
              Clear answers.
            </h2>
          </div>
          <div>
            {location.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="location-closing">
        <div className="wrap">
          <div className="eyebrow cyan">Plumbing service in {location.city}</div>
          <h2>
            Let’s get your plumbing
            <br />
            <span className="cyan">handled.</span>
          </h2>
          <p>
            Call {site.phone} or tell us about your project online.
          </p>
          <a
            href="/contact/"
            className="btn"
          >
            Request a free estimate <Icon name="arrow" />
          </a>
        </div>
        <img
          className="mountain-foot"
          src="/assets/mountains-w1200.webp"
          srcSet="/assets/mountains-w800.webp 800w, /assets/mountains-w1200.webp 1200w, /assets/mountains-w1600.webp 1600w, /assets/mountains-w2000.webp 2000w"
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
          width={2000}
          height={697}
        />
      </section>
    </>
  );
}
