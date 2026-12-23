import type { ReactNode } from "react";
import { credentialBadge, facts, textHref } from "@/data/facts";
import type { HeroPhoto } from "@/data/hero-photos";
import { site } from "@/data/site";
import { Icon } from "./Icon";

const CALL_HREF = "tel:+12082903889";

export type HeroCrumb = { href?: string; label: string };

export function Breadcrumbs({ crumbs }: { crumbs: HeroCrumb[] }) {
  return (
    <nav className="bread" aria-label="Breadcrumb">
      {crumbs.map((crumb, index) => {
        const last = index === crumbs.length - 1;
        return (
          <span
            className={last ? "bread-item is-current" : "bread-item"}
            key={`${crumb.label}-${index}`}
          >
            {index > 0 ? <Icon name="arrow" /> : null}
            {!last && crumb.href ? (
              <a href={crumb.href}>{crumb.label}</a>
            ) : (
              <span className="bread-label">{crumb.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function HeroActions({
  href = "/contact/",
  label = "Get a free estimate",
}: {
  href?: string;
  label?: string;
}) {
  const sms = textHref();
  return (
    <div className="actions hero-actions">
      <a className="btn" href={href}>
        {label} <Icon name="arrow" />
      </a>
      <div className="hero-secondary">
        <a className="hero-outline" href={CALL_HREF}>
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
  );
}

export function HeroBackground({ photo }: { photo: HeroPhoto }) {
  return (
    <picture>
      {photo.mobileSrc ? (
        <source media="(max-width: 700px)" srcSet={photo.mobileSrc} />
      ) : null}
      <img
        className="hero-background"
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={photo.sizes ?? "100vw"}
        alt={photo.alt ?? ""}
        width={photo.width}
        height={photo.height}
        fetchPriority="high"
        decoding="async"
        aria-hidden={photo.alt ? undefined : true}
      />
    </picture>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  headingClass = "seo-h1",
  kicker,
  lede,
  note,
  leading,
  primary,
  background,
  children,
  align = "start",
  showTrust = true,
  className = "",
}: {
  crumbs?: HeroCrumb[];
  eyebrow?: string;
  title: ReactNode;
  headingClass?: string;
  kicker?: ReactNode;
  lede?: ReactNode;
  note?: ReactNode;
  leading?: ReactNode;
  primary?: { href?: string; label?: string };
  background: HeroPhoto;
  children?: ReactNode;
  align?: "start" | "center";
  showTrust?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`pagehero band-hero${align === "center" ? " band-hero-center" : ""}${className ? ` ${className}` : ""}`}
    >
      <HeroBackground photo={background} />
      <div className="wrap band-hero-inner">
        {crumbs?.length ? <Breadcrumbs crumbs={crumbs} /> : null}
        <div className="band-hero-copy">
          {leading}
          {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h1 className={headingClass || undefined}>{title}</h1>
          {kicker}
          {lede ? <div className="band-hero-lede">{lede}</div> : null}
          {note}
          <HeroActions href={primary?.href} label={primary?.label} />
          {children}
          {showTrust ? <HeroTrust /> : null}
        </div>
      </div>
    </section>
  );
}

export function HeroTrust() {
  const familyLong = facts.ownersRelationship
    ? "Father and son"
    : "Owner-operated";
  const familyShort = facts.ownersRelationship
    ? "Father & son"
    : "Owner-operated";
  return (
    <div className="pillrow hero-trust">
      <span>
        <Icon name="shield" />
        <span className="trust-long">{credentialBadge()}</span>
        <span className="trust-short">Licensed & insured</span>
      </span>
      <span>
        <Icon name="users" />
        <span className="trust-long">{familyLong}</span>
        <span className="trust-short">{familyShort}</span>
      </span>
      <span>
        <Icon name="chat" />
        <span>Free estimates</span>
      </span>
    </div>
  );
}
