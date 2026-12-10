import type { Metadata } from "next";
import { hardWaterSections } from "@/content/guides/hard-water";
import { CiteBox } from "@/components/Authority";
import { BlogRichText } from "@/components/BlogRichText";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { countWords } from "@/data/blog/reading-time";
import { site } from "@/data/site";
import { hardnessChecked, hardnessRows } from "@/data/water-hardness";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";
import {
  articleAuthorNode,
  breadcrumbList,
  ORGANIZATION_ID,
} from "@/lib/schema";

const pathName = "/guides/hard-water-north-idaho/";
const published = "2026-12-09";
const title = "Hard Water in Kootenai and Bonner County";

export const metadata: Metadata = seoMetadata(
  pathName,
  withSocialMetadata({
    title: { absolute: "Hard Water in North Idaho, by Town" },
    description:
      "Hardness figures from North Idaho utility reports, by town, and what hard water does to water heaters and fixtures. No estimates. Call 208-290-3889.",
    alternates: { canonical: pathName },
  }),
);

function reviewedIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatIso(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function Page() {
  const reviewed = reviewedIso();
  const lede =
    "These hardness figures come only from a water system's own report. A missing town means that report did not publish a number we could quote.";
  const wordCount = [
    lede,
    ...hardWaterSections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].reduce((sum, block) => sum + countWords(block), 0);
  const url = new URL(pathName, site.url).toString();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides/" },
            { name: "Hard water", path: pathName },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            datePublished: published,
            dateModified: reviewed,
            wordCount,
            mainEntityOfPage: url,
            author: articleAuthorNode(),
            publisher: {
              "@id": ORGANIZATION_ID,
              name: site.name,
              logo: {
                "@type": "ImageObject",
                url: `${site.url}/assets/preferred-logo-truck.webp`,
              },
            },
          },
        ]}
      />
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/guides/", label: "Guides" },
          { label: "Hard water" },
        ]}
        title={title}
        note={
          <p className="guide-byline">
            By <a href="/about/">Hunter Norris</a>, Preferred Plumbing
            Solutions. Last reviewed{" "}
            <time dateTime={reviewed}>{formatIso(reviewed)}</time>.
          </p>
        }
        lede={<p>{lede}</p>}
        primary={{
          href: "/contact/",
          label: (
            <>
              Get a free estimate <Icon name="arrow" />
            </>
          ),
        }}
      />
      <article className="section wrap guide-prose">
        <h2>Hardness by town</h2>
        <p>
          Data last checked {hardnessChecked}. Grains per gallon are milligrams
          per liter divided by 17.1, rounded to 0.1.{" "}
          <a href="/downloads/north-idaho-water-hardness.csv">
            Download the CSV
          </a>
          .
        </p>
        <table className="data-table">
          <caption>
            Published water hardness for systems that print a figure
          </caption>
          <thead>
            <tr>
              <th scope="col">Town</th>
              <th scope="col">Water system</th>
              <th scope="col">Hardness mg/L</th>
              <th scope="col">Grains per gallon</th>
              <th scope="col">Report year</th>
              <th scope="col">Source</th>
            </tr>
          </thead>
          <tbody>
            {hardnessRows.map((row) => (
              <tr key={`${row.system}-${row.hardnessMgL}`}>
                <td>
                  <a href={`/locations/${row.slug}/`}>{row.town}</a>
                </td>
                <td>{row.system}</td>
                <td>{row.hardnessMgL}</td>
                <td>{row.grainsPerGallon}</td>
                <td>{row.reportYear}</td>
                <td>
                  <a href={row.sourceUrl}>{row.sourceLabel}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {hardWaterSections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
          </section>
        ))}
        <CiteBox kind="data" title={title} path={pathName} />
      </article>
      <QuoteBand
        id="quote-end"
        formId="quote_hard_water"
        title="Want the heater or the softener looked at?"
        lede="Call 208-290-3889 Sunday through Friday, 7am to 5pm, or send the form. Saturday is closed. Estimates are free."
        heading="Request a free estimate"
      />
    </>
  );
}
