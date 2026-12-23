import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { BlogPostCard } from "@/components/BlogPostCard";
import { Icon } from "@/components/Icon";
import { CustomerReviews } from "@/components/Authority";
import { HeroTrust } from "@/components/PageHero";
import { QuoteBand } from "@/components/QuoteBand";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import { getBlogPost, toBlogSummary } from "@/data/blog";
import { credentialBadge, facts, textHref } from "@/data/facts";
import { site } from "@/data/site";
import { locations } from "@/data/locations";
import { contactHref } from "@/lib/contact";

export const metadata: Metadata = seoMetadata(
  "/",
  withSocialMetadata({
    title: {
      absolute: "Preferred Plumbing Solutions | Spirit Lake Plumber",
    },
    description:
      "Preferred Plumbing Solutions — owner-operated plumber in Spirit Lake, ID for repairs, water heaters, radiant heat, and new work. Call 208-290-3889.",
    alternates: {
      canonical: "/",
    },
  }),
);

const indexedArticleSlugs = [
  "drains-backing-up",
  "leak-detection-cost-north-idaho",
  "heated-driveway-snow-loads-spirit-lake",
] as const;

/** Dec–Feb only. Baked in at static export, so a rebuild outside winter drops the strip. */
function showColdSnapStrip(date = new Date()): boolean {
  const month = date.getMonth();
  return month === 11 || month === 0 || month === 1;
}

export default function Page() {
  const sms = textHref();
  const latestPosts = indexedArticleSlugs.flatMap((slug) => {
    const post = getBlogPost(slug);
    return post ? [toBlogSummary(post)] : [];
  });
  const coldSnap = showColdSnapStrip();

  return (
    <article>
      <link
        rel="preload"
        as="image"
        href="/assets/hero-home-480.webp"
        imageSrcSet="/assets/hero-home-480.webp 1x, /assets/hero-home-640.webp 2x"
        media="(max-width: 700px)"
        fetchPriority="high"
      />
      <section className={"hero home-hero band-hero home-hero-work"}>
        <picture>
          <source
            media="(max-width: 700px)"
            srcSet="/assets/hero-home-480.webp 1x, /assets/hero-home-640.webp 2x"
          />
          <img
            className="hero-background"
            src="/assets/hero-home-640.webp"
            srcSet="/assets/hero-home-640.webp 640w, /assets/hero-home-1024.webp 1024w"
            sizes="100vw"
            alt=""
            width={1024}
            height={682}
            fetchPriority="high"
            decoding="async"
            aria-hidden="true"
          />
        </picture>
        <div className={"wrap hero-grid hero-text-only home-hero-grid"}>
          <div>
            <div className={"eyebrow"}>
              {"Your local, owner-operated plumbing team"}
            </div>
            <h1 className="seo-h1">
              {seoH1("/") ?? "Plumber in Spirit Lake, ID"}
            </h1>
            <p className="cyan home-hero-tagline">Built for North Idaho.</p>
            <p>
              {
                "Preferred Plumbing Solutions of Spirit Lake, Idaho handles plumbing repairs, water heaters, drains, radiant heat, remodels, and new construction across Kootenai County."
              }
            </p>
            <div className="actions hero-actions">
              <a className="btn" href="#quote-end">
                Get my free quote <Icon name="arrow" />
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
            <HeroTrust />
          </div>
        </div>
      </section>
      {coldSnap ? (
        <aside className="home-cold-strip" aria-label="Winter plumbing help">
          <div className="wrap">
            <p>
              <a href="/guides/frozen-pipes-north-idaho/">
                Cold snap? North Idaho frozen-pipe guide
              </a>
              {" · "}
              <a href="/blog/burst-pipe-winter-idaho-what-to-do/">
                If a pipe bursts
              </a>
              {". Sun–Fri 7am–5pm. Call "}
              <a href="tel:2082903889">208-290-3889</a>
              {"."}
            </p>
          </div>
        </aside>
      ) : null}
      <div className={"wrap trust"}>
        {facts.yearsInTrade != null ? (
          <div>
            <strong>{`${facts.yearsInTrade}+ YEARS`}</strong>
            <span>{"of plumbing experience"}</span>
          </div>
        ) : (
          <div>
            <strong>{"LOCALLY OWNED"}</strong>
            <span>{"Spirit Lake shop"}</span>
          </div>
        )}
        {facts.foundedYear ? (
          <div>
            <strong>{`SINCE ${facts.foundedYear}`}</strong>
            <span>{"In business"}</span>
          </div>
        ) : (
          <div>
            <strong>{"OWNER-OPERATED"}</strong>
            <span>{"Real people. Direct answers."}</span>
          </div>
        )}
        {facts.ownersRelationship ? (
          <div>
            <strong>{"FATHER & SON"}</strong>
            <span>{"Ron and Hunter Norris"}</span>
          </div>
        ) : (
          <div>
            <strong>{"BUILT FOR IDAHO"}</strong>
            <span>{"Heating & plumbing expertise"}</span>
          </div>
        )}
        {facts.bonded ? (
          <div>
            <strong>{"LICENSED"}</strong>
            <span>{"Insured and bonded"}</span>
          </div>
        ) : (
          <div>
            <strong>{"FREE ESTIMATES"}</strong>
            <span>{"Let's talk about your project"}</span>
          </div>
        )}
      </div>
      {"\n"}
      <section id={"services"} className={"intro wrap"}>
        <div className={"sectionhead"}>
          <div>
            <div className={"eyebrow"}>
              {"One team. Your whole plumbing system."}
            </div>
            <h2>
              {"Big builds."}
              <br />
              {"Everyday fixes."}
            </h2>
          </div>
          <p>
            {
              "New home or old problem, we bring the same care to every connection. Find the help you need."
            }
          </p>
        </div>
        <div className={"services"}>
          <article className={"service "}>
            <span className={"service-icon"}>
              <Icon name="wrench" />
            </span>
            <ResponsiveImg
              src="/assets/repairs-realistic.webp"
              alt="Plumbing & repairs illustration"
              width={360}
              height={240}
              widths={[360]}
            />
            <h3>{"Plumbing & repairs"}</h3>
            <p>
              {
                "Leaks, fixtures, and the repairs that need a reliable pair of hands."
              }
            </p>
            <a href={"/services/emergency/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
          <article className={"service featured"}>
            <span className={"service-icon"}>
              <Icon name="heat" />
            </span>
            <ResponsiveImg
              src="/assets/floor.webp"
              alt="Radiant floor heat illustration"
              width={360}
              height={240}
              widths={[360]}
            />
            <h3>{"Radiant floor heat"}</h3>
            <p>
              {"Comfort from the ground up, designed for North Idaho winters."}
            </p>
            <a href={"/services/radiant-heat/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
          <article className={"service "}>
            <span className={"service-icon"}>
              <Icon name="tank" />
            </span>
            <ResponsiveImg
              src="/assets/tankless.webp"
              alt="Tankless water heaters illustration"
              width={360}
              height={540}
              widths={[360]}
            />
            <h3>{"Tankless water heaters"}</h3>
            <p>
              {
                "Installation, replacement, and repairs for on-demand hot water."
              }
            </p>
            <a href={"/services/tankless-water-heaters/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
          <article className={"service "}>
            <span className={"service-icon"}>
              <Icon name="pipe" />
            </span>
            <ResponsiveImg
              src="/assets/camera.webp"
              alt="Drains & sewer lines illustration"
              width={360}
              height={311}
              widths={[360]}
            />
            <h3>{"Drains & sewer lines"}</h3>
            <p>{"Find the problem and get your plumbing moving again."}</p>
            <a href={"/services/drain-cleaning/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
          <article className={"service "}>
            <span className={"service-icon"}>
              <Icon name="heat" />
            </span>
            <ResponsiveImg
              src="/assets/manifold.webp"
              alt="Boilers & hydronics illustration"
              width={360}
              height={329}
              widths={[360]}
            />
            <h3>{"Boilers & hydronics"}</h3>
            <p>
              {
                "Thoughtful layouts, zone controls, and heating system expertise."
              }
            </p>
            <a href={"/services/radiant-heat/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
          <article className={"service "}>
            <span className={"service-icon"}>
              <Icon name="home" />
            </span>
            <ResponsiveImg
              src="/assets/new-construction-rough-in-transparent.webp"
              alt="New construction plumbing rough-in illustration"
              width={360}
              height={329}
              widths={[360]}
            />
            <h3>{"New construction"}</h3>
            <p>{"Plumbing from the first rough-in to the final fixture."}</p>
            <a href={"/services/new-construction/"}>
              {"Tell us what you need "}
              <span>{"↗"}</span>
            </a>
          </article>
        </div>
        <div className="home-more-services">
          <div>
            <p className="eyebrow">More ways we help</p>
            <p>
              Remodels, commercial plumbing, and{" "}
              <a href="/services/heated-driveways/">
                heated driveways in Coeur d'Alene and North Idaho
              </a>
              .
            </p>
          </div>
          <div className="home-more-links">
            <a href="/services/remodels/">Remodels</a>
            <a href="/services/commercial/">Commercial plumbing</a>
            <a href="/services/heated-driveways/">Heated driveways</a>
            <a className="btn dark" href="tel:2082903889">
              Call 208-290-3889
            </a>
          </div>
        </div>
      </section>
      {"\n"}
      <section className={"winter"}>
        <div className={"wrap winter-grid"}>
          <div className={"winter-photo"}>
            <img
              src="/assets/winter-w1600.webp"
              srcSet="/assets/winter-w960.webp 960w, /assets/winter-w1600.webp 1280w, /assets/winter.webp 1280w"
              sizes="(max-width: 1120px) 100vw, 55vw"
              alt="Heated brick walkway staying clear while snow covers the lawn and street"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <p className="winter-credit">
              Photo:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Holland_-_Home_of_the_heated_sidewalks.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Daniel Morrison
              </a>
              ,{" "}
              <a
                href="https://creativecommons.org/licenses/by/2.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 2.0
              </a>
              , cropped
            </p>
          </div>
          <div className={"winter-copy"}>
            <div className={"eyebrow"}>
              {"A little less winter in your winter."}
            </div>
            <h2>
              {"Keep the warmth."}
              <br />
              <span className={"cyan"}>{"Lose the ice."}</span>
            </h2>
            <p>
              {
                "Our hydronic radiant expertise goes beyond your floors. Heated driveways and snow-melt systems help keep approaches clearer when North Idaho weather moves in — reviewed as their own project, not an afterthought."
              }
            </p>
            <ul className={"checks"}>
              <li>{"Hydronic radiant floor heating"}</li>
              <li>{"Heated driveways & snow-melt systems"}</li>
              <li>{"Builder planning for custom homes"}</li>
            </ul>
            <div className={"actions"}>
              <a
                className={"btn"}
                href={contactHref({ service: "radiant-heat" })}
              >
                {"Request a Radiant Heat Estimate ↗"}
              </a>
              <a className={"btn white"} href={"/services/heated-driveways/"}>
                {"Heated driveway projects ↗"}
              </a>
            </div>
          </div>
        </div>
      </section>
      {"\n"}
      <section className={"story home-family-preview"} id={"about"}>
        <div className={"wrap story-grid"}>
          <div className={"owner-frame"}>
            <ResponsiveImg
              src="/assets/hunter.webp"
              alt="Hunter Norris of Preferred Plumbing Solutions"
              width={1145}
              height={1374}
              widths={[640, 960, 1145]}
              sizes="(max-width: 720px) 92vw, 420px"
            />
            <div className={"owner-label"}>
              <strong>{"Owners on the tools."}</strong>
              {"That’s the Preferred difference."}
            </div>
          </div>
          <div className={"story-copy"}>
            <div className={"eyebrow"}>{"Locally owned. Your home."}</div>
            <h2>
              {"Locally owned."}
              <br />
              <span style={{ color: "#078ac9" }}>
                {"A name we stand behind."}
              </span>
            </h2>
            <p>
              {facts.ownersRelationship &&
              facts.foundedYear &&
              facts.yearsInTrade != null
                ? `Preferred Plumbing Solutions is a father-and-son shop in Spirit Lake, in business since ${facts.foundedYear}. Ron Norris has ${facts.yearsInTrade}+ years of plumbing experience. Hunter Norris, his son, is a licensed plumber and the owner on the tools for new construction, radiant heat, remodels, and everyday repairs.`
                : "Preferred Plumbing Solutions is locally owned and owner-operated out of Spirit Lake. Hunter Norris is the owner. You get the owner on the tools for new construction, radiant heat, remodels, and everyday repairs."}
            </p>
            <p>
              {
                "When you call, you talk to the people doing the work. We show up, explain the job, and build systems meant to handle life in North Idaho."
              }
            </p>
            <div className={"values"}>
              <div>
                {facts.ownersRelationship
                  ? "✓ Father and son"
                  : "✓ Owner-operated"}
              </div>
              <div>{`✓ ${credentialBadge()}`}</div>
              <div>
                {facts.foundedYear
                  ? `✓ In business since ${facts.foundedYear}`
                  : "✓ Local to Spirit Lake"}
              </div>
              <div>{"✓ Free estimates"}</div>
            </div>
            <div className={"home-family-footer"}>
              <div className={"signature"}>
                {facts.ownersRelationship
                  ? "Ron & Hunter Norris"
                  : "Hunter Norris, owner"}
              </div>
              <div className={"home-family-actions"}>
                <a className={"btn dark"} href={"tel:2082903889"}>
                  {"Talk with our team"}
                </a>
                <a className={"btn home-about-link"} href={"/about/"}>
                  {"About us →"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {"\n"}
      <section className={"process"}>
        <div className={"wrap"}>
          <div className={"process-head"}>
            <div className={"eyebrow cyan"}>
              {"Good plumbing. Straightforward process."}
            </div>
            <h2>{"Let’s get it handled."}</h2>
          </div>
          <div className={"steps"}>
            <div className={"step"}>
              <div className={"big"}>
                <Icon name="phone" />
              </div>
              <div>
                <h3>{"Tell us the problem."}</h3>
                <p>
                  {
                    "Call or send a request. Tell us what’s happening and where you’re located."
                  }
                </p>
              </div>
            </div>
            <div className={"step"}>
              <div className={"big"}>
                <Icon name="chat" />
              </div>
              <div>
                <h3>{"Know the plan."}</h3>
                <p>
                  {
                    "We talk through your project, explain the options, and provide an estimate."
                  }
                </p>
              </div>
            </div>
            <div className={"step"}>
              <div className={"big"}>
                <Icon name="wrench" />
              </div>
              <div>
                <h3>{"Back to your day."}</h3>
                <p>
                  {
                    "Our owner-operated team gets to work with care for your home and your time."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {"\n"}
      <section className={"work wrap"} id={"work"}>
        <div className={"sectionhead"}>
          <div>
            <div className={"eyebrow"}>
              {"From behind the walls to the finishing touches"}
            </div>
            <h2>
              {"Built to work."}
              <br />
              {"Made to last."}
            </h2>
          </div>
          <p>
            {
              "Complete plumbing for new construction, remodels, and the spaces you use every day."
            }
          </p>
        </div>
        <div className={"photos"}>
          <div className={"photo"}>
            <ResponsiveImg
              src="/assets/real-modern-bathroom-fixtures-1.webp"
              alt="Preferred Plumbing bathroom vanity project"
              width={960}
              height={1280}
              widths={[640, 960]}
              sizes="(max-width: 720px) 92vw, 560px"
            />
            <div>
              <span>{"REMODELS & UPGRADES"}</span>
              <h3>{"A fresh start for your space."}</h3>
            </div>
          </div>
          <div className={"photo"}>
            <ResponsiveImg
              src="/assets/real-new-construction-rough-in-1.webp"
              alt="Preferred Plumbing construction rough-in project"
              width={960}
              height={1280}
              widths={[640, 960]}
              sizes="(max-width: 720px) 92vw, 560px"
            />
            <div>
              <span>{"NEW CONSTRUCTION"}</span>
              <h3>{"Get the foundation right."}</h3>
            </div>
          </div>
        </div>
        <div className={"linkline"}>
          <span>{"Actual projects from Preferred’s live gallery."}</span>
          <a href={"/gallery/"}>{"Explore all project photos ↗"}</a>
        </div>
      </section>
      {"\n"}
      <section className={"areas"} id={"areas"}>
        <div className={"wrap areas-grid"}>
          <div>
            <div className={"eyebrow"}>{"Close to home. Ready to help."}</div>
            <h2>
              {"Spirit Lake roots."}
              <br />
              {"North Idaho reach."}
            </h2>
            <p>
              Based in Spirit Lake and serving North Idaho and nearby Eastern
              Washington. The{" "}
              <a href="/locations/spirit-lake-id/">Spirit Lake plumber</a> page
              is home base. For a{" "}
              <a href="/locations/rathdrum-id/">Rathdrum plumber</a>, including{" "}
              <a href="/locations/rathdrum-id/">
                emergency plumbing in Rathdrum
              </a>{" "}
              during business hours, Sunday through Friday, 7am–5pm.
            </p>
            <div className={"towns"}>
              {[
                "spirit-lake-id",
                "coeur-dalene-id",
                "post-falls-id",
                "sandpoint-id",
                "hayden-id",
                "rathdrum-id",
                "priest-river-id",
                "athol-id",
              ].map((slug) => {
                const town = locations.find((l) => l.slug === slug);
                const mainTown =
                  slug === "spirit-lake-id" ||
                  slug === "post-falls-id" ||
                  slug === "coeur-dalene-id" ||
                  slug === "hayden-id" ||
                  slug === "rathdrum-id" ||
                  slug === "sandpoint-id";
                return town ? (
                  <span key={slug}>
                    {mainTown ? (
                      <a href={`/locations/${slug}/`}>Plumber in {town.city}</a>
                    ) : (
                      town.city
                    )}
                  </span>
                ) : null;
              })}
            </div>
            <div className={"actions"}>
              <a className={"btn dark"} href={"/locations/"}>
                {"View our service area "}
                <Icon name="arrow" />
              </a>
              <a
                href={"tel:2082903889"}
                style={{
                  fontWeight: "800",
                  fontSize: "13px",
                  color: "#0875aa",
                }}
              >
                {"Not listed? Call 208-290-3889"}
              </a>
            </div>
          </div>
          <ResponsiveImg
            src="/assets/van.webp"
            alt="Preferred Plumbing service van in Spirit Lake, Idaho"
            width={1280}
            height={512}
            widths={[640, 1280]}
            sizes="(max-width: 720px) 92vw, 560px"
          />
        </div>
      </section>
      {"\n"}
      <section className={"home-latest"} id={"latest-articles"}>
        <div className={"wrap"}>
          <div className={"sectionhead"}>
            <div>
              <div className={"eyebrow"}>{"From the Spirit Lake shop"}</div>
              <h2>{"Latest articles"}</h2>
            </div>
            <p>
              {
                "New guides on backed-up drains, water heaters, sewer lines, and what a plumbing job costs in North Idaho."
              }
            </p>
          </div>
          <div className={"blog-grid"}>
            {latestPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
          <p className="home-resources">
            <strong>{"Resources. "}</strong>
            <a href="/blog/plumber-cost-spirit-lake-idaho/">
              {"What a plumber costs in Spirit Lake"}
            </a>
            {", "}
            <a href="/blog/why-is-my-water-heater-leaking/">
              {"why a water heater is leaking"}
            </a>
            {", and "}
            <a href="/blog/sewer-line-repair-cost-idaho/">
              {"sewer line repair cost in Idaho"}
            </a>
            {"."}
          </p>
          <div className={"linkline"}>
            <span>{"More plumbing guides from jobs around Spirit Lake."}</span>
            <a href={"/blog/"}>{"Read all articles ↗"}</a>
          </div>
        </div>
      </section>
      {"\n"}
      <section className="section wrap">
        <div className="eyebrow">Guides</div>
        <h2>Two references worth keeping.</h2>
        <p>
          <a href="/guides/frozen-pipes-north-idaho/">
            Frozen pipes and winterizing in North Idaho
          </a>
          {" and "}
          <a href="/guides/hard-water-north-idaho/">
            hard water by town, from utility reports
          </a>
          {"."}
        </p>
      </section>
      <CustomerReviews />
      <section className={"faq wrap"}>
        <div className={"faq-grid"}>
          <div>
            <div className={"eyebrow"}>{"Before you give us a call"}</div>
            <h2>
              {"Good questions."}
              <br />
              {"Clear answers."}
            </h2>
            <p>
              {"Have something else in mind?"}
              <br />
              <a
                href={"tel:2082903889"}
                style={{ color: "#087aaa", fontWeight: "800" }}
              >
                {"208-290-3889"}
              </a>
            </p>
          </div>
          <div>
            <details>
              <summary>{"Do you handle urgent plumbing repairs?"}</summary>
              <p>
                {
                  "Yes. Call during business hours, Sunday through Friday, 7am–5pm, to discuss an urgent repair. Saturday is closed. Availability depends on the job and location."
                }
              </p>
            </details>
            <details>
              <summary>{"Can you help with a new home build?"}</summary>
              <p>
                {
                  "Yes. We handle new construction plumbing, from rough-in through fixtures, and can discuss your plans and schedule."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Do you install radiant heat and heated driveways?"}
              </summary>
              <p>
                {
                  "Yes. Radiant floors and hydronic snow-melt systems are part of our services. Call to discuss a layout for your property."
                }
              </p>
            </details>
            <details>
              <summary>{"Are estimates free?"}</summary>
              <p>
                {
                  "Yes. Contact our team to talk through your project and request a free estimate."
                }
              </p>
            </details>
            <details>
              <summary>{"Where are you based?"}</summary>
              <p>
                {
                  "Spirit Lake, Idaho. We serve North Idaho and nearby Eastern Washington communities. Call to confirm availability at your address."
                }
              </p>
            </details>
          </div>
        </div>
      </section>
      {"\n"}
      <QuoteBand
        id="quote-end"
        formId="quote_home_end"
        title="Your plumbing. Let's get it handled."
        lede="Tell us what you need. We’ll help you work out the next step."
        heading="Send the details"
      />
    </article>
  );
}
