import { existsSync } from "node:fs";
import path from "node:path";
import { facts } from "@/data/facts";
import { profiles, reviewLinks } from "@/data/profiles";
import { reviews, reviewsIndexable } from "@/data/reviews";
import { site } from "@/data/site";

export function hunterPhotoSrc(): string | null {
  const publicPath = path.join(
    process.cwd(),
    "public/images/team/hunter.webp",
  );
  return existsSync(publicPath) ? "/images/team/hunter.webp" : null;
}

export function CiteBox({
  kind,
  title,
  path: pagePath,
}: {
  kind: "guide" | "data";
  title: string;
  path: string;
}) {
  const url = new URL(pagePath, site.url).toString();
  const sentence = `${title}, by Hunter Norris, Preferred Plumbing Solutions, ${url}`;
  return (
    <aside className="cite-box">
      <h2>{kind === "data" ? "Cite this data" : "Cite this guide"}</h2>
      <p>{sentence}</p>
    </aside>
  );
}

export function LocalResources() {
  return (
    <section className="section tint" aria-label="Local resources">
      <div className="wrap">
        <div className="eyebrow">Local resources</div>
        <h2>Guides for this area</h2>
        <ul className="resource-links">
          <li>
            <a href="/guides/frozen-pipes-north-idaho/">
              Frozen pipes and winterizing in North Idaho
            </a>
          </li>
          <li>
            <a href="/guides/hard-water-north-idaho/">
              Hard water by town, from utility reports
            </a>
          </li>
          <li>
            <a href="/services/water-heaters/">Water heater repair and replacement</a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function CustomerReviews({ place }: { place?: string }) {
  if (!reviewsIndexable) return null;
  return (
    <section className="section wrap" aria-label="Recent customer reviews">
      <div className="eyebrow">Recent customer reviews</div>
      <h2>{place ? `Reviews from ${place}` : "Recent customer reviews"}</h2>
      <ul className="review-list">
        {reviews.map((review) => (
          <li key={`${review.sourceUrl}-${review.date}`}>
            <p>{review.text}</p>
            <p>
              {review.author}, {review.town}, {review.date}. {review.rating} out of 5.{" "}
              <a href={review.sourceUrl}>{review.sourceName}</a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReviewHelp() {
  return (
    <section className="section wrap">
      <h2>Reviews coming soon</h2>
      <p>
        This page will list reviews only after a customer leaves one on a public
        site and the wording is copied here exactly. Nothing on this page is a
        sample or a composite.
      </p>
      {reviewLinks.length > 0 ? (
        <>
          <p>Leave a review where you already hired us:</p>
          <ul className="resource-links">
            {reviewLinks.map((link) => (
              <li key={link.url}>
                <a href={link.url} rel="noopener noreferrer">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p>
        Hours are Sunday through Friday, 7am to 5pm. Saturday is closed. Call{" "}
        <a href={site.phoneHref}>{site.phone}</a>.
      </p>
    </section>
  );
}

export function ProfileLinks() {
  const listed = profiles.filter((profile) => profile.url);
  if (!listed.length) return null;
  return (
    <section className="section wrap" id="profiles">
      <h2>Where to find us online</h2>
      <p>
        These are the public profiles already linked from this site. A profile
        is added here only after the address is confirmed.
      </p>
      <ul className="resource-links">
        {listed.map((profile) => (
          <li key={profile.url}>
            <a href={profile.url} rel="noopener noreferrer">
              {profile.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CredentialsBlock() {
  if (!facts.licenseNumber) return null;
  return (
    <section className="section wrap" id="credentials">
      <h2>Credentials</h2>
      <p>
        Idaho license {facts.licenseNumber}. Look up a contractor license at{" "}
        <a href="https://dopl.idaho.gov/">the Idaho Division of Occupational and
        Professional Licenses</a>
        .
      </p>
    </section>
  );
}

export function RonBlock() {
  if (!facts.ron.role && !facts.ownersRelationship && facts.yearsInTrade == null) {
    return null;
  }
  const sentences: string[] = [];
  if (facts.ownersRelationship) {
    sentences.push(`Ron and Hunter Norris are ${facts.ownersRelationship}.`);
  } else if (facts.ron.role) {
    sentences.push(
      `Ron Norris, ${facts.ron.role}, works with Hunter Norris at the same shop.`,
    );
  }
  if (facts.yearsInTrade != null) {
    sentences.push(`Ron has ${facts.yearsInTrade}+ years of plumbing experience.`);
  }
  if (facts.ownersRelationship) {
    sentences.push("Hunter, his son, is a licensed plumber.");
  }
  if (facts.foundedYear) {
    sentences.push(`The company has been in business since ${facts.foundedYear}.`);
  }
  if (!sentences.length) return null;
  return <p>{sentences.join(" ")}</p>;
}
