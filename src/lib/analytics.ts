/**
 * Thin typed wrapper around public/pps-analytics.js (which owns the gtag
 * bootstrap, CSP-safe loading, host/internal-traffic guards and tel: tracking).
 * Safe to call during SSR/static export: everything no-ops without `window`.
 */

declare global {
  interface Window {
    ppsTrack?: (name: string, params?: Record<string, unknown>) => void;
    ppsAttribution?: () => Record<string, string>;
    PPS_GA?: { id?: string; ads?: string; hosts?: string[] };
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.ppsTrack?.(name, params);
}

/** Fire when a quote/contact form is accepted by the server. Never pass name/phone/email. */
export function trackLead(params: {
  form_id: string;
  lead_town?: string;
  lead_issue?: string;
}) {
  trackEvent("generate_lead", { ...params, transport_type: "beacon" });
}

export function getAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    return window.ppsAttribution?.() ?? {};
  } catch {
    return {};
  }
}
