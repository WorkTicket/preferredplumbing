"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { serviceAreaTowns, site } from "@/data/site";
import { getAttribution, trackLead } from "@/lib/analytics";
import { Icon } from "./Icon";

const TURNSTILE_SITE_KEY = "0x4AAAAAAFoontrgAeyZ2g5v";

const QUOTE_TOOL_NAME = "request_plumbing_estimate";
const QUOTE_TOOL_DESCRIPTION =
  "Request a free plumbing estimate or service appointment from Preferred Plumbing in North Idaho (Spirit Lake, Coeur d'Alene, Post Falls, Hayden, Rathdrum, Athol, Sandpoint).";

const QUOTE_ISSUES = [
  { value: "leak-repair", label: "Leak or burst pipe" },
  { value: "water-heater", label: "Water heater" },
  { value: "drain-sewer", label: "Clogged drain / sewer" },
  { value: "water-softener", label: "Water softener" },
  { value: "remodel", label: "Kitchen / bath remodel plumbing" },
  { value: "new-construction", label: "New construction plumbing" },
  { value: "radiant-heat", label: "Radiant heat / heated driveway" },
  { value: "other", label: "Something else" },
] as const;

export type QuoteIssue = (typeof QUOTE_ISSUES)[number]["value"];

type QuoteFormProps = {
  id?: string;
  heading?: string;
  defaultTown?: string;
  defaultIssue?: QuoteIssue;
  formId?: string;
  /** Wait to load Turnstile until the form is near the viewport. */
  lazy?: boolean;
};

export function QuoteForm({
  id = "quote",
  heading = "Get a free quote",
  defaultTown = "",
  defaultIssue,
  formId = "quote_form",
  lazy = true,
}: QuoteFormProps) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || TURNSTILE_SITE_KEY;
  const useTurnstile = siteKey !== "off";
  const endpoint = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT || "/api/contact";
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(!lazy);
  const showChallenge = useTurnstile && inView;
  const fieldId = (name: string) => `${formId}-${name}`;

  useEffect(() => {
    if (!lazy || inView) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "480px 0px" },
    );
    observer.observe(node);
    const enable = () => setInView(true);
    node.addEventListener("focusin", enable);
    node.addEventListener("pointerdown", enable);
    return () => {
      observer.disconnect();
      node.removeEventListener("focusin", enable);
      node.removeEventListener("pointerdown", enable);
    };
  }, [lazy, inView]);

  useEffect(() => {
    if (!showChallenge || !window.turnstile) return;
    setReady(true);
  }, [showChallenge]);

  useEffect(() => {
    if (!showChallenge || !ready || !widgetRef.current || !window.turnstile) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
      callback: setToken,
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
      }
      widgetId.current = null;
    };
  }, [ready, siteKey, showChallenge]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (useTurnstile && !token) {
      setError("Please complete the security check.");
      setState("error");
      return;
    }
    const data = new FormData(form);
    const town = String(data.get("town") || "");
    const issueValue = String(data.get("issue") || "");
    const issueLabel =
      QUOTE_ISSUES.find((issue) => issue.value === issueValue)?.label ?? "Something else";
    const details = String(data.get("details") || "").trim();
    const attribution = getAttribution();
    const message =
      details.length >= 10
        ? details
        : `Quick quote request: ${issueLabel} in ${town}.${details ? ` ${details}` : ""}`;

    setState("sending");
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          phone: String(data.get("phone") || ""),
          email: "",
          city: town,
          service: issueLabel,
          message,
          referral: attribution.utm_source
            ? `${attribution.utm_source}${attribution.utm_medium ? ` / ${attribution.utm_medium}` : ""}`
            : "",
          _honey: String(data.get("_honey") || ""),
          turnstileToken: token,
          form_id: formId,
          page: window.location.pathname,
          ...attribution,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;
      if (!response.ok || !result?.success) {
        throw new Error(result?.error || "Unable to send your request right now.");
      }
      trackLead({ form_id: formId, lead_town: town, lead_issue: issueValue });
      form.reset();
      setState("ok");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : `Unable to send. Please call ${site.phone}.`,
      );
      setState("error");
    } finally {
      setToken("");
      if (widgetId.current && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
    }
  }

  if (state === "ok") {
    return (
      <section ref={sectionRef} id={id} className="quote-card" aria-live="polite">
        <h3>Thanks, we got it.</h3>
        <p>
          We’ll call you back Sunday–Friday, 7am–5pm. Closed Saturday. Sooner? Call{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id={id} className="quote-card">
      {showChallenge ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="lazyOnload"
          onLoad={() => setReady(true)}
        />
      ) : null}
      <h3>{heading}</h3>
      <p>Name, phone, town, and what’s going on. We reply Sunday–Friday, 7am–5pm.</p>
      <form
        className="form contact-form"
        data-pps-form={formId}
        action="/api/contact"
        method="post"
        toolname={QUOTE_TOOL_NAME}
        tooldescription={QUOTE_TOOL_DESCRIPTION}
        onSubmit={onSubmit}
      >
        <input
          id={fieldId("honey")}
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="quote-honey"
        />
        <div className="fields">
          <label htmlFor={fieldId("name")}>
            Your name
            <input
              id={fieldId("name")}
              name="name"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Full name"
            />
          </label>
          <label htmlFor={fieldId("phone")}>
            Phone
            <input
              id={fieldId("phone")}
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="208-XXX-XXXX"
            />
          </label>
          <label htmlFor={fieldId("town")}>
            Town
            <select
              id={fieldId("town")}
              name="town"
              required
              autoComplete="address-level2"
              defaultValue={defaultTown}
              toolparamdescription="Town or community in North Idaho or nearby Eastern Washington where the plumbing work is needed."
            >
              <option value="" disabled>
                Select your town
              </option>
              {serviceAreaTowns.map((town) => (
                <option key={town.city} value={`${town.city}, ${town.region}`}>
                  {town.city}, {town.region}
                </option>
              ))}
              <option value="Other">Other / not listed</option>
            </select>
          </label>
          <label htmlFor={fieldId("issue")}>
            What’s going on?
            <select
              id={fieldId("issue")}
              name="issue"
              required
              autoComplete="off"
              defaultValue={defaultIssue ?? ""}
              toolparamdescription="The plumbing problem or project type, such as a leak, water heater, drain, remodel, or new construction."
            >
              <option value="" disabled>
                Choose one
              </option>
              {QUOTE_ISSUES.map((issue) => (
                <option key={issue.value} value={issue.value}>
                  {issue.label}
                </option>
              ))}
            </select>
          </label>
          <label className="full" htmlFor={fieldId("details")}>
            Anything else? (optional)
            <textarea
              id={fieldId("details")}
              name="details"
              rows={3}
              autoComplete="off"
              placeholder="Where is it, and how long has it been happening?"
              toolparamdescription="Optional extra details about the job, where it is on the property, and how long it has been happening."
            />
          </label>
        </div>
        {showChallenge ? <div ref={widgetRef} className="mt-3" /> : null}
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Get my free quote"} <Icon name="arrow" />
        </button>
        {state === "error" ? (
          <p role="alert" className="quote-error">
            {error} Or call <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        ) : null}
        <small>No spam. Free estimates. Please don’t send card or password details.</small>
      </form>
    </section>
  );
}
