import { Fragment, type ReactNode } from "react";
import { credentialBadge, facts, textHref } from "@/data/facts";
import type { HeroPhoto } from "@/data/hero-photos";
import { lakeHero } from "@/data/hero-photos";
import { site } from "@/data/site";
import type { IconName } from "@/data/icons";
import { Icon } from "./Icon";

const CALL_HREF = "tel:+12082903889";

export type HeroCrumb = { href?: string; label: string };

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
  showPhone = true,
  extraOutline,
  background = lakeHero,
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
  primary?: { href: string; label: ReactNode };
  showPhone?: boolean;
  extraOutline?: { href: string; label: ReactNode; icon?: IconName };
  background?: HeroPhoto;
  children?: ReactNode;
  align?: "start" | "center";
  showTrust?: boolean;
  className?: string;
}) {
  const sms = textHref();
  const photo = background;
  const outlined =
    extraOutline || showPhone || sms ? (
      <div className="hero-secondary">
        {extraOutline ? (
          <a className="hero-outline" href={extraOutline.href}>
            {extraOutline.icon ? <Icon name={extraOutline.icon} /> : null}
            <span>{extraOutline.label}</span>
          </a>
        ) : null}
        {showPhone ? (
          <a className="hero-outline" href={CALL_HREF}>
            <Icon name="phone" />
            <span>{site.phone}</span>
          </a>
        ) : null}
        {sms ? (
          <a className="hero-outline" href={sms}>
            <Icon name="message" />
            <span>Text us</span>
          </a>
        ) : null}
      </div>
    ) : null;

  return (
    <section
      className={`pagehero band-hero${align === "center" ? " band-hero-center" : ""}${className ? ` ${className}` : ""}`}
    >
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
      <div className="wrap band-hero-inner">
        {crumbs?.length ? (
          <nav className="bread" aria-label="Breadcrumb">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <Fragment key={`${crumb.label}-${index}`}>
                  {index > 0 ? <Icon name="arrow" /> : null}
                  {!last && crumb.href ? (
                    <a href={crumb.href}>{crumb.label}</a>
                  ) : (
                    <span>{crumb.label}</span>
                  )}
                </Fragment>
              );
            })}
          </nav>
        ) : null}
        <div className="band-hero-copy">
          {leading}
          {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h1 className={headingClass || undefined}>{title}</h1>
          {kicker}
          {lede ? <div className="band-hero-lede">{lede}</div> : null}
          {note}
          {primary ? (
            <div className="actions hero-actions">
              <a className="btn" href={primary.href}>
                {primary.label}
              </a>
              {outlined}
            </div>
          ) : (
            outlined
          )}
          {children}
          {showTrust ? <TrustRow /> : null}
        </div>
      </div>
    </section>
  );
}

function TrustRow() {
  return (
    <div className="pillrow">
      <span>
        <Icon name="shield" />
        {` ${credentialBadge()}`}
      </span>
      <span>
        <Icon name="users" />
        {facts.ownersRelationship ? " Father and son" : " Owner-operated"}
      </span>
      <span>
        <Icon name="chat" />
        {" Free estimates"}
      </span>
    </div>
  );
}
