import {
  rathdrumWaterHeaterFaqs,
  rathdrumWaterHeatersSeo,
} from "@/content/rathdrum-water-heaters";
import { site } from "@/data/site";
import { seoH1 } from "@/lib/seo";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { QuoteForm } from "./QuoteForm";

const PATH = "/services/water-heaters/rathdrum-id/";

const ESTIMATE_LABEL = "Request an estimate";

function FaqAnswer({ text }: { text: string }) {
  const suffix = `${ESTIMATE_LABEL}.`;
  if (!text.endsWith(suffix)) return <p>{text}</p>;
  return (
    <p>
      {text.slice(0, -suffix.length)}
      <a href="/contact/">{ESTIMATE_LABEL}</a>.
    </p>
  );
}

export function RathdrumWaterHeaterPage() {
  const url = `${site.url}${PATH}`;
  const h1 = seoH1(PATH) || rathdrumWaterHeatersSeo.h1;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: h1,
            description: rathdrumWaterHeatersSeo.description,
            serviceType: "Water heater repair and replacement",
            url,
            provider: { "@id": `${site.url}/#business` },
            areaServed: {
              "@type": "City",
              name: "Rathdrum",
              containedInPlace: {
                "@type": "AdministrativeArea",
                name: "Idaho",
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: rathdrumWaterHeaterFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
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
                name: "Services",
                item: `${site.url}/services/`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Water Heater Installation & Replacement",
                item: `${site.url}/services/water-heaters/`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "Rathdrum",
                item: url,
              },
            ],
          },
        ]}
      />

      <section className="pagehero location-hero rathdrum-wh">
        <div className="wrap">
          <div className="bread">
            <a href="/">Home</a>
            <Icon name="arrow" />
            <a href="/services/">Services</a>
            <Icon name="arrow" />
            <a href="/services/water-heaters/">Water Heaters</a>
            <Icon name="arrow" />
            <span>Rathdrum</span>
          </div>
          <div className="hero-grid">
            <div>
              <div className="eyebrow">Rathdrum water heaters</div>
              <h1 className="seo-h1">{h1}</h1>
              <div className="town-intro">
                <p>
                  No hot water in Rathdrum in December is more than an
                  inconvenience. It means cold showers before work, dishes
                  piling up, and a house full of people asking when it&apos;ll
                  be fixed. Preferred Plumbing Solutions repairs and replaces
                  tank and tankless water heaters for homes and businesses
                  across Rathdrum and the Rathdrum Prairie. We&apos;re a
                  owner-operated shop based in Spirit Lake, usually 20–30
                  minutes north of town on Highway 41.
                </p>
                <p>
                  <strong>Hours, straight up:</strong> Sunday through Friday,
                  7am–5pm. Closed Saturday. We are not an overnight service. If
                  your heater quits, call early in the day at{" "}
                  <a href={site.phoneHref}>{site.phone}</a> and we&apos;ll tell
                  you honestly how soon a truck can get there.
                </p>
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
            <img
              className="cutout"
              src="/Preferred-Plumbing-Hero-Images/water-heaters.webp"
              alt="Tank water heater"
              fetchPriority="high"
              width={467}
              height={700}
            />
          </div>
        </div>
      </section>

      <section
        id="why-water-heaters-struggle-in-rathdrum-winters"
        className="section"
      >
        <div className="wrap prose town-copy">
          <h2>Why Water Heaters Struggle in Rathdrum Winters</h2>
          <p>
            Winter is when a borderline water heater finally gives out. Three
            things work against it here:
          </p>
          <ul>
            <li>
              <strong>Colder incoming water.</strong> In January the water
              coming into your tank is much colder than it is in July. The
              burner or elements run longer to heat every gallon, which puts
              more wear on the thermostat, gas valve, elements, and anode rod.
            </li>
            <li>
              <strong>Hard water and sediment.</strong> Aquifer water on the
              Rathdrum Prairie runs hard. Minerals settle at the bottom of the
              tank as scale, which insulates the water from the burner, causes
              rumbling and popping, and shortens tank life. More on this in our
              guide to{" "}
              <a href="/blog/water-softeners-idaho-panhandle/">
                water softeners in the Idaho Panhandle
              </a>
              .
            </li>
            <li>
              <strong>Cold install locations.</strong> Many Rathdrum homes,
              shops, and outbuildings have heaters in garages, crawlspaces, or
              unheated utility rooms. Cold drafts can blow out pilots and freeze
              supply lines.
            </li>
          </ul>
          <p>
            Our{" "}
            <a href="/blog/water-heater-winter-checklist-north-idaho/">
              winter water heater checklist for North Idaho
            </a>{" "}
            covers simple things homeowners can check before a problem turns
            into a no-heat call.
          </p>
        </div>
      </section>

      <section id="signs-your-water-heater-needs-repair" className="section">
        <div className="wrap prose town-copy">
          <h2>Signs Your Water Heater Needs Repair</h2>
          <p>Call us if you notice any of these:</p>
          <ol>
            <li>
              <strong>No hot water, or hot water that runs out fast.</strong>{" "}
              This is often a failed element, thermostat, thermocouple, or gas
              valve, or a tank packed with sediment.
            </li>
            <li>
              <strong>Water around the base of the tank.</strong> It might be a
              fitting, the temperature-and-pressure relief valve, condensation,
              or the tank itself.{" "}
              <a href="/blog/why-is-my-water-heater-leaking/">
                Why is my water heater leaking?
              </a>{" "}
              explains how to tell them apart.
            </li>
            <li>
              <strong>Rumbling, popping, or banging.</strong> This usually means
              sediment buildup.
            </li>
            <li>
              <strong>Rusty or smelly hot water.</strong> The anode rod may be
              used up, or the inside of the tank may be corroding.
            </li>
            <li>
              <strong>A pilot light that won&apos;t stay lit</strong> on a gas
              unit.
            </li>
            <li>
              <strong>
                Water that&apos;s hotter or colder than the setting.
              </strong>{" "}
              That points to a thermostat or control problem.
            </li>
          </ol>
        </div>
      </section>

      <section
        id="if-your-water-heater-is-leaking-right-now"
        className="section"
      >
        <div className="wrap prose town-copy">
          <h2>If Your Water Heater Is Leaking Right Now</h2>
          <ol>
            <li>
              <strong>Shut off the cold-water supply</strong> at the valve on
              top of the heater. If it&apos;s stuck, shut off the main water
              valve. If you&apos;re on a well, turn off the well pump breaker.
            </li>
            <li>
              <strong>Cut the power or gas.</strong> On an electric heater, flip
              its breaker. On a gas heater, turn the control to
              &quot;Pilot&quot; or &quot;Off.&quot;
            </li>
            <li>
              <strong>Move belongings</strong> away from the water and take
              photos for insurance.
            </li>
            <li>
              <strong>
                Call <a href={site.phoneHref}>{site.phone}</a>
              </strong>{" "}
              during business hours (Sun–Fri, 7am–5pm).
            </li>
          </ol>
          <p>
            Because our shop is just north of Rathdrum, a same-day visit during
            business hours is often realistic, but it depends on that day&apos;s
            schedule. For other urgent problems, see{" "}
            <a href="/services/emergency/">emergency plumbing</a>.
          </p>
        </div>
      </section>

      <section id="repair-or-replace" className="section">
        <div className="wrap prose town-copy">
          <h2>Repair or Replace?</h2>
          <p>
            We don&apos;t push a new heater if a repair makes sense. We&apos;ll
            look at the age and condition of the tank, whether the tank itself
            is leaking (that can&apos;t be repaired), how much sediment and
            corrosion there is, and whether the unit still keeps up with your
            household. A failed element, thermostat, or relief valve is usually
            a reasonable fix. A tank that&apos;s corroding from the inside is
            not.
          </p>
          <p>
            For a deeper look, read{" "}
            <a href="/blog/water-heater-repair-or-replace/">
              should you repair or replace your water heater
            </a>
            . If replacement is the right call, our{" "}
            <a href="/blog/water-heater-installation-cost-idaho/">
              water heater installation cost guide
            </a>{" "}
            explains what affects the price. We give a clear estimate before any
            work starts.
          </p>
        </div>
      </section>

      <section id="tank-vs-tankless" className="section">
        <div className="wrap prose town-copy">
          <h2>Tank vs. Tankless for Rathdrum Homes</h2>
          <p>
            When it&apos;s time to replace, many Rathdrum homeowners ask about
            tankless. Tankless units heat water on demand and save space, but
            very cold winter incoming water means sizing matters. An undersized
            unit can&apos;t keep up in January. Traditional tanks are simpler
            and cost less up front. We&apos;ll help you pick what fits your
            home, your usage, and your gas or electric setup. Compare the two in{" "}
            <a href="/blog/tankless-vs-tank-water-heaters-north-idaho/">
              tankless vs. tank water heaters in North Idaho
            </a>
            , or see our{" "}
            <a href="/services/tankless-water-heaters/">
              tankless water heater services
            </a>
            .
          </p>
          <p>
            Switching from electric to gas, or adding a gas heater? We also
            handle{" "}
            <a href="/services/gas-line/">gas line installation and repair</a>.
          </p>
        </div>
      </section>

      <section id="water-heater-services-in-rathdrum" className="section">
        <div className="wrap prose town-copy">
          <h2>Water Heater Services We Offer in Rathdrum</h2>
          <ul>
            <li>Tank water heater repair (gas and electric)</li>
            <li>Water heater replacement and new installation</li>
            <li>Tankless water heater installation and repair</li>
            <li>
              Thermostat, element, thermocouple, and gas valve replacement
            </li>
            <li>Relief valve and leaking fitting repair</li>
            <li>Tank flushing and anode rod checks</li>
            <li>
              Water softener installation to protect a new heater (
              <a href="/services/water-softeners/">water softeners</a>)
            </li>
          </ul>
          <p>
            See our full{" "}
            <a href="/services/water-heaters/">
              water heater installation &amp; replacement
            </a>{" "}
            page.
          </p>
          <p>
            Building a new Rathdrum home and placing the heater during rough-in?
            That scope is{" "}
            <a href="/services/new-construction/rathdrum-id/">
              new construction plumbing in Rathdrum
            </a>
            .
          </p>
        </div>
      </section>

      <section id="areas-we-serve-around-rathdrum" className="section">
        <div className="wrap prose town-copy">
          <h2>Areas We Serve Around Rathdrum</h2>
          <p>
            We cover all of <a href="/locations/rathdrum-id/">Rathdrum</a>:
            downtown and Main Street, the newer subdivisions, Twin Lakes, the
            Highway 41 and 53 corridors, and rural acreage across the prairie,
            including homes on private wells. The same crew also serves Spirit
            Lake, Athol, <a href="/locations/hayden-id/">Hayden</a>, Post Falls,
            and Coeur d&apos;Alene.
          </p>
        </div>
      </section>

      <section className="section wrap" id="faq">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">Rathdrum water heater FAQs</div>
            <h2>
              Local questions.
              <br />
              Clear answers.
            </h2>
          </div>
          <div className="town-copy">
            {rathdrumWaterHeaterFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <FaqAnswer text={faq.a} />
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap prose town-copy">
          <h2>No hot water in Rathdrum?</h2>
          <p>
            Call Preferred Plumbing Solutions at{" "}
            <strong>
              <a href={site.phoneHref}>{site.phone}</a>
            </strong>
            , Sunday–Friday 7am–5pm, or{" "}
            <a href="/contact/">request a free estimate</a>.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="local-story-grid">
          <div>
            <div className="eyebrow">Free estimate</div>
            <h2>Get a Rathdrum water heater estimate.</h2>
            <p>
              Sunday through Friday, 7am–5pm. Closed Saturday. Tell us whether
              the heater is gas or electric, and tank or tankless.
            </p>
          </div>
          <aside className="svc-aside" aria-label="Rathdrum water heater quote">
            <QuoteForm
              id="quote"
              heading="Free quote in Rathdrum"
              defaultTown="Rathdrum, ID"
              defaultIssue="water-heater"
              formId="quote_water_heaters_rathdrum_id"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
