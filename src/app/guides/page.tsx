import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { guidesHero } from "@/data/hero-photos";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";
import { breadcrumbList } from "@/lib/schema";

export const metadata: Metadata = seoMetadata(
  "/guides/",
  withSocialMetadata({
    title: { absolute: "Plumbing Guides for North Idaho" },
    description:
      "North Idaho plumbing guides from Preferred Plumbing Solutions: winter pipe protection and published water-hardness figures by town. Call 208-290-3889.",
    alternates: { canonical: "/guides/" },
  }),
);

const guides = [
  {
    href: "/guides/frozen-pipes-north-idaho/",
    title: "North Idaho frozen pipe and winterizing guide",
    text: "Where pipes freeze in crawlspaces, cabins, well houses, and garages, plus a printable cold-night checklist.",
    summary:
      "This guide walks through why North Idaho pipes freeze, which rooms and outbuildings fail first, and the shutoff order for a house that will sit empty. It covers crawlspaces, skirted cabins, well houses, hose bibs, and what to do if a line has already split. Hours for a real visit remain Sunday through Friday, 7am to 5pm.",
  },
  {
    href: "/guides/hard-water-north-idaho/",
    title: "Hard water by town",
    text: "Hardness numbers taken from utility water-quality reports, with towns omitted when a report does not publish one.",
    summary:
      "This guide publishes hardness figures only when a utility report actually prints them. It explains milligrams per liter versus grains per gallon, why Spirit Lake well water is not the same sample as a Coeur d'Alene city report, and what scale does to water heaters and fixtures. Towns without a published number stay off the table.",
  },
];

export default function Page() {
  return (
    <article>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/" },
        ])}
      />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Guides" }]}
        eyebrow="Guides"
        title="Plumbing guides for North Idaho"
        background={guidesHero}
        lede={
          <p>
            Two references from Preferred Plumbing Solutions in Spirit Lake.
            Both are written to be cited. Hours for a real visit are Sunday
            through Friday, 7am to 5pm. Saturday is closed.
          </p>
        }
        primary={{ href: "/contact/" }}
      />
      <section className="section wrap guide-prose">
        <h2>How to use these guides</h2>
        <p>
          These pages are homeowner references, not sales sheets. The frozen-pipe
          guide is for winterizing and for the first hour after a line splits.
          The hard-water guide is for reading a utility report before you buy a
          softener or replace a water heater. Neither page invents a town
          hardness number or a freeze-depth rule that a local inspector did not
          publish.
        </p>
        <p>
          Preferred Plumbing Solutions is based in Spirit Lake and works across
          North Idaho during business hours. If a guide tells you to shut the
          water off and the leak will not stop, call 208-290-3889 Sunday through
          Friday, 7am to 5pm. Saturday is closed. For shorter cost and how-to
          articles, use the <a href="/blog/">blog</a> or the{" "}
          <a href="/learn/">homeowner resource center</a>.
        </p>
        <div className="grid3">
          {guides.map((guide) => (
            <a className="article-card" href={guide.href} key={guide.href}>
              <div>
                <h2>{guide.title}</h2>
                <p>{guide.text}</p>
              </div>
            </a>
          ))}
        </div>
        {guides.map((guide) => (
          <article key={guide.href}>
            <h2>
              <a href={guide.href}>{guide.title}</a>
            </h2>
            <p>{guide.summary}</p>
          </article>
        ))}
        <p>
          <a href="/learn/">Homeowner resources</a>
          {" · "}
          <a href="/contact/">Request a free estimate</a>
        </p>
      </section>
    </article>
  );
}
