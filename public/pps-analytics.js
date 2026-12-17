/*!
 * Preferred Plumbing Solutions — GA4 loader + lead tracking (no dependencies).
 *
 * WHY THIS IS A PLAIN FILE: the live site is a static Next.js export on
 * Cloudflare Pages with a strict CSP (script-src 'self' …). Serving the loader
 * from our own origin keeps it allowed; only the Google hosts in
 * cloudflare/_headers.csp need to be added.
 *
 * Load with either:
 *   • React:   <Script src="/pps-analytics.js" strategy="afterInteractive" />  (see src/app/layout.snippet.tsx)
 *   • No-source fast path: node scripts/apply-seo-map.mjs --ga   (injects the tag into out/**.html)
 *
 * Config (all optional) via a global set BEFORE this file loads:
 *   window.PPS_GA = { id: "G-13HBCP9RZB", ads: "AW-XXXXXXXXX", hosts: ["www.callpreferredplumbing.com"] }
 *
 * Events sent (no personal data — never names, phones or emails):
 *   page_view            automatic (Enhanced Measurement also fires it on history changes)
 *   phone_click          any <a href="tel:…"> tap/click          params: link_location, page_path
 *   text_click           any <a href="sms:…"> tap/click           params: link_location, page_path
 *   form_start           first focus in a [data-pps-form]        params: form_id
 *   generate_lead        quote/contact form success (via ppsTrack) params: form_id, lead_town, lead_issue
 * Mark phone_click and generate_lead as KEY EVENTS in GA4 (see ga4/README.md).
 *
 * Internal-traffic guard: visit any page with ?internal=1 once on each owner/dev/office
 * device to stop counting that browser (?internal=0 undoes it). Also ignores localhost and
 * *.pages.dev / preview.* hosts unless ?ga_debug=1 is present.
 */
(function () {
  "use strict";
  var cfg = (typeof window !== "undefined" && window.PPS_GA) || {};
  var GA_ID = cfg.id || "G-13HBCP9RZB"; // GA4 web stream for property 546181359 (public ID, not a secret)
  var ADS_ID = cfg.ads || "";
  var HOSTS = cfg.hosts || [
    "www.callpreferredplumbing.com",
    "callpreferredplumbing.com",
  ];
  var q = new URLSearchParams(location.search);
  var debug = q.get("ga_debug") === "1";

  try {
    if (q.get("internal") === "1") localStorage.setItem("pps_internal", "1");
    if (q.get("internal") === "0") localStorage.removeItem("pps_internal");
  } catch (e) {}
  var isInternal = false;
  try {
    isInternal = localStorage.getItem("pps_internal") === "1";
  } catch (e) {}
  var hostOk = HOSTS.indexOf(location.hostname) !== -1;

  /* ---------- Attribution (first-touch for the session) ---------- */
  var ATTR_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "gbraid",
    "wbraid",
    "fbclid",
  ];
  function captureAttribution() {
    try {
      var found = {};
      var any = false;
      ATTR_KEYS.forEach(function (k) {
        var v = q.get(k);
        if (v) {
          found[k] = v.slice(0, 200);
          any = true;
        }
      });
      var existing = JSON.parse(sessionStorage.getItem("pps_attr") || "null");
      if (existing && !any) return; // keep first touch unless a new tagged link arrives
      var ref = document.referrer || "";
      try {
        if (ref && new URL(ref).hostname === location.hostname) ref = "";
      } catch (e) {}
      found.landing_page = location.pathname;
      found.referrer = ref.slice(0, 200);
      sessionStorage.setItem("pps_attr", JSON.stringify(found));
    } catch (e) {}
  }
  window.ppsAttribution = function () {
    try {
      return JSON.parse(sessionStorage.getItem("pps_attr") || "{}");
    } catch (e) {
      return {};
    }
  };
  captureAttribution();

  /* ---------- GA4 bootstrap ---------- */
  var enabled = (hostOk && !isInternal) || debug;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  window.ppsTrack = function (name, params) {
    if (!enabled) {
      if (debug) console.log("[pps] (disabled)", name, params);
      return;
    }
    params = params || {};
    params.page_path = params.page_path || location.pathname;
    if (name === "generate_lead" && !params.transport_type)
      params.transport_type = "beacon";
    if (debug) console.log("[pps]", name, params);
    window.gtag("event", name, params);
  };

  if (enabled && !window.__ppsGaLoaded) {
    window.__ppsGaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, debug ? { debug_mode: true } : {});
    if (ADS_ID) window.gtag("config", ADS_ID);
  }

  /* ---------- Delegated click tracking ---------- */
  function locationOf(el) {
    var tagged = el.closest("[data-ga-location]");
    if (tagged) return tagged.getAttribute("data-ga-location");
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    if (el.closest("main")) return "body";
    return "other";
  }
  function eventElement(target) {
    var el = target;
    if (el && el.nodeType === 3) el = el.parentElement;
    return el && el.closest ? el : null;
  }
  function trackContactLink(e) {
    // Middle-click is auxclick (button 1). Primary click does not also fire auxclick.
    if (e.type === "auxclick" && e.button !== 1) return;
    var el = eventElement(e.target);
    var a = el ? el.closest("a[href^='tel:'],a[href^='sms:']") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var now = Date.now();
    var last = window.__ppsLastContactClick;
    // Same element only: a second event (click + auxclick) must not double count,
    // and two different tel: links can still both count.
    if (last && last.el === a && now - last.t < 50) return;
    window.__ppsLastContactClick = { el: a, t: now };
    var isTel = href.indexOf("tel:") === 0;
    window.ppsTrack(isTel ? "phone_click" : "text_click", {
      link_location: locationOf(a),
      transport_type: "beacon",
    });
  }
  var started = {};
  if (!window.__ppsContactListeners) {
    window.__ppsContactListeners = true;
    document.addEventListener("click", trackContactLink, true);
    document.addEventListener("auxclick", trackContactLink, true);
    document.addEventListener("focusin", function (e) {
      var el = eventElement(e.target);
      var f = el ? el.closest("form[data-pps-form]") : null;
      if (!f) return;
      var id = f.getAttribute("data-pps-form");
      if (started[id]) return;
      started[id] = true;
      window.ppsTrack("form_start", { form_id: id });
    });
  }
})();
