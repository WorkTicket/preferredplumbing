import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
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
  },
  {
    href: "/guides/hard-water-north-idaho/",
    title: "Hard water by town",
    text: "Hardness numbers taken from utility water-quality reports, with towns omitted when a report does not publish one.",
  },
];

export default function Page() {
  return (
    <>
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
        lede={
          <p>
            Two references from Preferred Plumbing Solutions in Spirit Lake.
            Both are written to be cited. Hours for a real visit are Sunday
            through Friday, 7am to 5pm. Saturday is closed.
          </p>
        }
        primary={{
          href: "/contact/",
          label: (
            <>
              Get a free estimate <Icon name="arrow" />
            </>
          ),
        }}
      />
      <section className="section wrap">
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
        <p>
          <a href="/learn/">Homeowner resources</a>
          {" · "}
          <a href="/contact/">Request a free estimate</a>
        </p>
      </section>
    </>
  );
}
