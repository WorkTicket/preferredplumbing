"use client";

import { useEffect, useState } from "react";
import { textHref } from "@/data/facts";
import { site } from "@/data/site";
import { Icon } from "./Icon";

/** E.164 call link. SMS lives in textHref() and stays sms:+12082903889. */
const CALL_HREF = "tel:+12082903889";

/**
 * Mobile-only sticky bar. Three equal actions. Hours stay in the header
 * and footer so this row never wraps a phone number or an open/closed line.
 */
export function StickyMobileBar({ quoteHref }: { quoteHref?: string }) {
  const [localHref, setLocalHref] = useState<string | null>(null);

  useEffect(() => {
    const local =
      document.getElementById("quote") ??
      document.getElementById("quote-end") ??
      document.getElementById("estimate");
    setLocalHref(local ? `#${local.id}` : null);
  }, []);

  const href = quoteHref ?? localHref ?? "/contact/#estimate";
  const sms = textHref();

  return (
    <div
      className="mobilebar"
      data-visible="true"
      data-text={sms ? "true" : undefined}
      data-ga-location="sticky_bar"
      role="region"
      aria-label={
        sms ? "Call, text, or request a quote" : "Call or request a quote"
      }
    >
      <a
        className="bar-call"
        href={CALL_HREF}
        aria-label={`Call ${site.name} at ${site.phone}`}
      >
        <Icon name="phone" />
        <span>Call</span>
      </a>
      {sms ? (
        <a
          className="bar-text"
          href={sms}
          aria-label={`Text ${site.name} at ${site.phone}`}
        >
          <Icon name="message" />
          <span>Text</span>
        </a>
      ) : null}
      <a className="bar-quote" href={href} aria-label="Get a free quote">
        <Icon name="clipboard" />
        <span>Get quote</span>
      </a>
    </div>
  );
}
