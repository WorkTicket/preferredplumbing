import {
  extendedServiceAreas,
  locations,
  publishedLocations,
} from "@/data/locations";
import { credentialBadge } from "@/data/facts";
import { Breadcrumbs, HeroActions } from "./PageHero";
import { site } from "@/data/site";
import { seoH1 } from "@/lib/seo";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { LocationsDirectory } from "./LocationsDirectory";
import { ServiceCards } from "./ServiceCards";

const faqs = [
  {
    q: "What if my town isn’t listed?",
    a: "Call 208-290-3889 with the address and a short description of the work. We’ll confirm whether we can get to you and what travel to expect in the estimate.",
  },
  {
    q: "Do you charge extra for farther towns?",
    a: "Travel depends on the job. For longer trips we plan the visit, stage parts at the shop, and include any travel in the free estimate before work starts, so there are no surprises on the day.",
  },
  {
    q: "Can I book urgent work outside Spirit Lake?",
    a: "Call during business hours, Sunday through Friday, 7am to 5pm. Response time depends on the job, current workload, and your location. We’re closed Saturday.",
  },
  {
    q: "What should I send for a larger project?",
    a: "The address, plans or photos, the stage of construction or remodeling, and the timing you have in mind. That lets us discuss the full scope on the first call.",
  },
];

const trust = [
  ["users", "Owner-operated", "Talk directly with the owner"],
  ["shield", credentialBadge(), "Work that meets code"],
  ["check", "Free estimates", "Scope explained before work starts"],
  ["clock", "Sun–Fri, 7am–5pm", "Closed Saturday"],
] as const;

export function LocationsPage() {
  const url = `${site.url}/locations/`;
  return (
    <article>
      <JsonLd
        data={[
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
                item: url,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${url}#towns`,
            name: "Towns served by Preferred Plumbing Solutions",
            url,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: publishedLocations.map((l, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `${l.city}, ${l.state}`,
                url: `${site.url}/locations/${l.slug}/`,
              })),
            },
          },
        ]}
      />
      <section className="pagehero location-hero">
        <div className="wrap">
          <Breadcrumbs
            crumbs={[{ href: "/", label: "Home" }, { label: "Locations" }]}
          />
          <div className="hero-grid">
            <div>
              <div className="eyebrow">North Idaho & Eastern Washington</div>
              <h1 className="seo-h1">
                {seoH1("/locations/") ?? "Plumbing service areas"}
              </h1>
              <p>
                Plumbing, radiant heat, and project support for{" "}
                {locations.length} communities, all served from our Spirit Lake
                shop. Find your town, or call and we’ll confirm your address.
              </p>
              <HeroActions href="/contact/" />
              <a className="hub-hero-link" href="#service-area">
                See the service area
              </a>
            </div>
            <div className="location-visual hub-visual">
              <img
                className="cutout"
                src="/Preferred-Plumbing-Hero-Images/locations.webp"
                alt="Preferred Plumbing service area across North Idaho and Eastern Washington"
                fetchPriority="high"
                width={1536}
                height={1024}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap guide-prose">
        <h2>Towns we serve</h2>
        <p>
          Preferred Plumbing Solutions works from Spirit Lake. Core town pages
          cover the North Idaho hubs we dispatch to most often. Extended towns
          are listed here as service-area coverage, not as separate doorway
          pages. Call and we will confirm the trip.
        </p>
        <p>
          In Kootenai County we serve{" "}
          <a href="/locations/spirit-lake-id/">Spirit Lake</a>,{" "}
          <a href="/locations/athol-id/">Athol</a>,{" "}
          <a href="/locations/rathdrum-id/">Rathdrum</a>,{" "}
          <a href="/locations/hayden-id/">Hayden</a>,{" "}
          <a href="/locations/coeur-dalene-id/">Coeur d&apos;Alene</a>, and{" "}
          <a href="/locations/post-falls-id/">Post Falls</a>. Those pages cover
          repairs, water heaters, drains, radiant heat, heated driveways, and
          new construction from the same shop.
        </p>
        <p>
          In Bonner County we keep a town page for{" "}
          <a href="/locations/sandpoint-id/">Sandpoint</a>. Extended coverage
          includes Blanchard, Priest River, Oldtown, and Clark Fork. Wells,
          septic systems, and seasonal cabins show up more often on these
          northern routes, and we plan those trips from Spirit Lake.
        </p>
        <p>
          In Washington we serve Newport, Chattaroy, and Mead, in Pend Oreille
          County and Spokane County. Washington jobs are scheduled from Spirit
          Lake. Travel, when there is any, is part of the free estimate before
          work starts.
        </p>
        <p>
          Moscow is in Latah County, about two hours south, so it stays an
          extended Palouse run rather than a same-day town page. Bayview is
          inside the area we list for the business and does not have a town
          page. If your address is somewhere else, call and we will tell you
          whether we can take the job.
        </p>
        <p>
          Extended service areas we still cover by appointment:{" "}
          {extendedServiceAreas
            .map((town) => `${town.city}, ${town.state === "Idaho" ? "ID" : "WA"}`)
            .join("; ")}
          .
        </p>
        <p>
          Two longer references sit with these pages: the{" "}
          <a href="/guides/frozen-pipes-north-idaho/">
            frozen-pipe and winterizing guide
          </a>{" "}
          and the <a href="/guides/hard-water-north-idaho/">hard-water guide</a>
          . For a visit, use the <a href="/contact/">contact form</a> or call
          208-290-3889. Hours are Sunday through Friday, 7am to 5pm. Saturday is
          closed.
        </p>
      </section>

      <section className="hub-trust" aria-label="Why homeowners call Preferred">
        <div className="wrap">
          <ul>
            {trust.map(([icon, title, note]) => (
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

      <LocationsDirectory />

      <section className="section tint">
        <div className="wrap">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">Work we do in every town</div>
              <h2>
                From the first pipe
                <br />
                to the final fixture.
              </h2>
            </div>
            <a href="/services/" className="btn dark">
              All services <Icon name="arrow" />
            </a>
          </div>
          <ServiceCards
            slugs={[
              "emergency",
              "radiant-heat",
              "water-heaters",
              "new-construction",
              "drain-cleaning",
              "remodels",
            ]}
          />
        </div>
      </section>

      <section className="planning-section">
        <div className="wrap planning-grid">
          <div>
            <div className="eyebrow cyan">Make the first call count</div>
            <h2>
              Let’s plan
              <br />
              <span className="cyan">the visit.</span>
            </h2>
            <p>
              Share your address, the issue or project, and a few photos if you
              have them. We’ll confirm availability and discuss the scope before
              scheduling.
            </p>
            <a className="btn" href="/contact/">
              Contact Preferred <Icon name="phone" />
            </a>
          </div>
          <div className="plan-steps">
            {[
              [
                "pin",
                "Where is the property?",
                "Share the address and any access details that may affect the visit.",
              ],
              [
                "camera",
                "What can you show us?",
                "A fixture, an equipment label, or a project plan can make the conversation more useful.",
              ],
              [
                "clock",
                "What timing do you need?",
                "Call during business hours for urgent work. Discuss scheduling for larger projects and travel.",
              ],
            ].map(([ic, h, p]) => (
              <div key={h}>
                <span className="step-icon">
                  <Icon name={ic as "pin" | "camera" | "clock"} />
                </span>
                <div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">Before you schedule</div>
            <h2>
              One address.
              <br />A few good details.
            </h2>
          </div>
          <div>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="location-closing">
        <div className="wrap">
          <div className="eyebrow cyan">Spirit Lake roots. Regional reach.</div>
          <h2>
            Let’s get your
            <br />
            <span className="cyan">project moving.</span>
          </h2>
          <p>Call 208-290-3889 or send a free-estimate request.</p>
          <a href="/contact/" className="btn">
            Talk to our team <Icon name="arrow" />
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
    </article>
  );
}
