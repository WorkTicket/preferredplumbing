import { ContactPreparation } from "@/components/EditorialSections";
import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { EstimateForm } from "@/components/EstimateForm";
import { SafeEmail } from "@/components/SafeEmail";
import { textHref } from "@/data/facts";
import { site } from "@/data/site";

export const metadata: Metadata = seoMetadata(
  "/contact/",
  withSocialMetadata({
    title: "Free Estimate — 208-290-3889",
    description:
      "Request a free plumbing estimate from Preferred Plumbing in Spirit Lake, ID. Call 208-290-3889 or send the form — clear pricing first.",
    alternates: {
      canonical: "/contact/",
    },
  }),
);

export default function Page() {
  const sms = textHref();
  return (
    <>
      <section className={"pagehero contact-hero"}>
        <div className={"wrap"}>
          <div className={"bread"}>
            <a href={"/"}>{"Home"}</a>
            <Icon name="arrow" />
            <span>{"Contact our team"}</span>
          </div>
          <div className={"hero-grid"}>
            <div>
              <div className={"eyebrow"}>{"Contact our team"}</div>
              <h1 className="seo-h1">
                {seoH1("/contact/") ?? "Contact Preferred Plumbing Solutions"}
              </h1>
              <p>
                {
                  "A new project, an urgent repair, or a quick question. We’re ready to hear what you need."
                }
              </p>
              <div className="actions hero-actions">
                <a className="btn" href="#estimate">
                  {"Get a free estimate "}
                  <Icon name="arrow" />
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
              className={"cutout"}
              src={"/Preferred-Plumbing-Hero-Images/contact.webp"}
              alt={"Contact the Preferred Plumbing Solutions team"}
              fetchPriority={"high"}
              width={1536}
              height={1024}
            />
          </div>
        </div>
      </section>
      <section className={"section wrap"}>
        <div className={"contact-grid"}>
          <div>
            <div className={"eyebrow"}>{"Real people. Direct answers."}</div>
            <h2>
              {"Let’s get"}
              <br />
              {"connected."}
            </h2>
            <p>
              {
                "Call during business hours for urgent help. For planned projects, send an estimate request with a few details."
              }
            </p>
            <div className={"contact-card"}>
              <Icon name="phone" />
              <div>
                <strong>{"Call Preferred"}</strong>
                <p>
                  <a href={"tel:2082903889"}>{"208-290-3889"}</a>
                </p>
              </div>
            </div>
            {sms ? (
              <div className={"contact-card"}>
                <Icon name="chat" />
                <div>
                  <strong>{"Text us"}</strong>
                  <p>
                    <a href={sms}>{"208-290-3889"}</a>
                  </p>
                </div>
              </div>
            ) : null}
            <div className={"contact-card"}>
              <Icon name="mail" />
              <div>
                <strong>{"Email Hunter"}</strong>
                <p>
                  <SafeEmail {...site.hunterEmailParts} />
                </p>
              </div>
            </div>
            <div className={"contact-card"}>
              <Icon name="mail" />
              <div>
                <strong>{"Email Ron"}</strong>
                <p>
                  <SafeEmail {...site.ronEmailParts} />
                </p>
              </div>
            </div>
            <div className={"contact-card"}>
              <Icon name="clock" />
              <div>
                <strong>{"Business hours"}</strong>
                <p>
                  {"Sunday–Friday · 7am–5pm"}
                  <br />
                  {"Saturday closed"}
                </p>
              </div>
            </div>
            <div className={"contact-card"}>
              <Icon name="pin" />
              <div>
                <strong>{"Our home base"}</strong>
                <p>{"Spirit Lake, Idaho 83869"}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="contact-form-hours">
              {"Call "}
              <a href={"tel:2082903889"}>{"208-290-3889"}</a>
              {sms ? (
                <>
                  {" or "}
                  <a href={sms}>{"text us"}</a>
                </>
              ) : null}
              {". Sun–Fri 7am–5pm, closed Saturday."}
            </p>
            <EstimateForm />
          </div>
        </div>
        <div className={"area-panel"}>
          <div className={"split"}>
            <div>
              <div className={"eyebrow cyan"}>
                {"North Idaho & Eastern Washington"}
              </div>
              <h3>{"Local roots. A wider reach."}</h3>
              <p>
                {
                  "Spirit Lake, Coeur d’Alene, Post Falls, Sandpoint, Hayden, Rathdrum, and surrounding communities."
                }
              </p>
              <a className={"btn"} href={"/locations/"}>
                {"Find your area "}
                <Icon name="pin" />
              </a>
            </div>
            <img
              src={"/assets/van.webp"}
              alt={"Preferred Plumbing branded van"}
              loading={"lazy"}
              width={1600}
              height={640}
            />
          </div>
        </div>
      </section>

      <ContactPreparation />
    </>
  );
}
