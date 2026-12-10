"use client";

import { useEffect, useState } from "react";
import { textHref } from "@/data/facts";
import { site } from "@/data/site";
import { businessStatus } from "@/lib/hours";
import { Icon } from "./Icon";

/**
 * Mobile-only sticky bar. Open/closed is filled in after mount so the
 * static HTML does not claim a stale status.
 */
export function StickyMobileBar({ quoteHref }: { quoteHref?: string }) {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);
  const [localHref, setLocalHref] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setStatus(businessStatus());
    tick();
    const local =
      document.getElementById("quote") ?? document.getElementById("quote-end");
    setLocalHref(local ? `#${local.id}` : null);
    const timer = window.setInterval(tick, 60_000);
    return () => window.clearInterval(timer);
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
      aria-label={sms ? "Call, text, or request a quote" : "Call or request a quote"}
    >
      <a className="bar-call" href={site.phoneHref} aria-label={`Call ${site.name} at ${site.phone}`}>
        <span className="bar-label">
          <Icon name="phone" />
          <span>
            Call
            <strong>{site.phone}</strong>
          </span>
        </span>
        <span className="bar-status" data-open={status?.open ? "true" : "false"}>
          {status ? status.text : "Sun–Fri 7am–5pm"}
        </span>
      </a>
      {sms ? (
        <a className="bar-text" href={sms} aria-label={`Text ${site.name} at ${site.phone}`}>
          <Icon name="chat" /> Text us
        </a>
      ) : null}
      <a href={href}>
        <Icon name="chat" /> Free quote
      </a>
    </div>
  );
}
