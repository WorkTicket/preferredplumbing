import type { Metadata } from "next";
import { frozenPipeSections } from "@/content/guides/frozen-pipes";
import { CiteBox } from "@/components/Authority";
import { BlogRichText } from "@/components/BlogRichText";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteBand } from "@/components/QuoteBand";
import { countWords } from "@/data/blog/reading-time";
import { site } from "@/data/site";
import { withSocialMetadata } from "@/lib/metadata";
import { seoMetadata } from "@/lib/seo";
import {
  articleAuthorNode,
  breadcrumbList,
  ORGANIZATION_ID,
} from "@/lib/schema";

const pathName = "/guides/frozen-pipes-north-idaho/";
const published = "2026-12-09";
const title = "North Idaho Frozen Pipe & Winterizing Guide";

export const metadata: Metadata = seoMetadata(
  pathName,
  withSocialMetadata({
    title: { absolute: "North Idaho Frozen Pipe Winterizing Guide" },
    description:
      "How North Idaho pipes freeze in crawlspaces, cabins, and well houses, plus a cold-night checklist and what to do if a line bursts. Call 208-290-3889.",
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
    "Pipes in North Idaho freeze where the heat does not reach, not because of a single county frost number.";
  const wordCount = [
    lede,
    ...frozenPipeSections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.steps ?? []),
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
            { name: "Frozen pipes", path: pathName },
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
          { label: "Frozen pipes" },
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
        {frozenPipeSections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <BlogRichText key={paragraph} text={paragraph} />
            ))}
            {section.steps ? (
              <ol>
                {section.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : null}
          </section>
        ))}
        <p>
          <a href="/downloads/north-idaho-freeze-checklist.pdf">
            Print the one-page freeze checklist (PDF)
          </a>
        </p>
        <CiteBox kind="guide" title={title} path={pathName} />
      </article>
      <QuoteBand
        id="quote-end"
        formId="quote_frozen_guide"
        title="Frozen line or a cabin to close up?"
        lede="Call 208-290-3889 Sunday through Friday, 7am to 5pm. Saturday is closed. If water is running and you cannot shut it off, call your water utility or emergency services."
        heading="Request a free estimate"
      />
    </>
  );
}
