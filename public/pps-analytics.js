/* Preferred Plumbing privacy controller; optional analytics loads only after consent. */
(function () {
  "use strict";
  const key = "pps_analytics_consent_v1";
  const cfg = window.PPS_GA || {};
  const gaId = cfg.id || "G-13HBCP9RZB";
  const release = document.documentElement.dataset.release === "production";
  const production = release && location.protocol === "https:" &&
    location.hostname === "www.callpreferredplumbing.com" &&
    (!location.port || location.port === "443") &&
    (!cfg.hosts || cfg.hosts.includes(location.hostname));
  const signalOn = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  const q = new URLSearchParams(location.search);
  const debug = q.get("ga_debug") === "1" && production;
  let internal = false, choice = null, enabled = false;
  try {
    if (q.get("internal") === "1") localStorage.setItem("pps_internal", "1");
    if (q.get("internal") === "0") localStorage.removeItem("pps_internal");
    internal = localStorage.getItem("pps_internal") === "1";
  } catch {}
  const banner = document.querySelector("[data-pps-consent]");
  const opener = document.querySelector("[data-pps-consent-settings]");
  const accept = banner?.querySelector("[data-pps-accept]");
  const reject = banner?.querySelector("[data-pps-reject]");
  const signal = banner?.querySelector("[data-pps-privacy-signal]");
  let runtime, pending, attempts = 0, queue = [], last;
  const started = new Set();
  const allowed = () => enabled && !signalOn();
  function readChoice() {
    try {
      const value = localStorage.getItem(key);
      return value === "accepted" || value === "rejected" ? value : null;
    } catch { return null; }
  }
  function clearAttribution() { try { sessionStorage.removeItem("pps_attr"); } catch {} }
  function captureAttribution() {
    try {
      const found = {};
      for (const k of ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","gbraid","wbraid","fbclid"]) {
        const v = q.get(k); if (v) found[k] = v.slice(0,200);
      }
      if (!Object.keys(found).length && sessionStorage.getItem("pps_attr")) return;
      found.landing_page = location.pathname;
      try {
        const u = new URL(document.referrer);
        found.referrer = u.hostname === location.hostname ? "" : (u.origin + u.pathname).slice(0,200);
      } catch { found.referrer = ""; }
      sessionStorage.setItem("pps_attr",JSON.stringify(found));
    } catch {}
  }
  function clearAnalyticsCookies() {
    if (!production) return;
    for (const entry of document.cookie.split(";")) {
      const name = entry.split("=")[0].trim();
      if (/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) {
        document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=callpreferredplumbing.com; Secure; SameSite=Lax";
      }
    }
  }
  function ensureRuntime() {
    if (!allowed() || runtime || pending || attempts >= 3) return;
    const url = "/pps-analytics-runtime-v3.mjs" + (attempts ? "?retry="+attempts : "");
    attempts++;
    pending = import(url).then(module => {
      runtime = module.createAnalytics(window,document,gaId,debug);
      if (allowed()) {
        runtime.activate();
        for (const [name,params] of queue) runtime.track(name,params);
      }
      queue = [];
    }).catch(() => {}).finally(() => { pending = null; });
  }
  window.ppsAttribution = function() {
    if (!allowed()) return {};
    try { return JSON.parse(sessionStorage.getItem("pps_attr") || "{}"); } catch { return {}; }
  };
  window.ppsTrack = function(name,params) {
    if (!allowed()) return false;
    params = {...(params || {})};
    params.page_path ||= location.pathname;
    if (name === "generate_lead") params.transport_type ||= "beacon";
    if (runtime) runtime.track(name,params);
    else {
      if (queue.length >= 50) queue.shift();
      queue.push([name,params]); ensureRuntime();
    }
    return true;
  };
  function locationOf(a) {
    const custom = a.closest("[data-ga-location]");
    if (custom) return custom.getAttribute("data-ga-location");
    if (a.closest(".bottom")) return "sticky_bar";
    if (a.closest(".hero,.page-lead")) return "hero";
    if (a.closest("header")) return "header";
    if (a.closest("footer")) return "footer";
    if (a.closest("main")) return "body";
    return "other";
  }
  function targetElement(target) { return target?.nodeType===3 ? target.parentElement : target; }
  function contactLink(event) {
    if (!allowed() || event.type==="auxclick" && event.button!==1) return;
    const a = targetElement(event.target)?.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const now = Date.now();
    if (last?.el===a && now-last.t<50) return;
    last = {el:a,t:now};
    const phone=href.startsWith("tel:"), text=href.startsWith("sms:"), quote=href.includes("#estimate")||href==="/contact/";
    if (phone||text||quote) window.ppsTrack(phone?"phone_click":text?"text_click":"quote_cta_click",{link_location:locationOf(a),transport_type:"beacon"});
  }
  function formStart(event) {
    const form = targetElement(event.target)?.closest?.("form[data-pps-form]");
    if (!form) return;
    const id=form.getAttribute("data-pps-form");
    if (!started.has(id) && window.ppsTrack("form_start",{form_id:id})) started.add(id);
  }
  function listen(on) {
    const method = on ? "addEventListener" : "removeEventListener";
    document[method]("click",contactLink,true);
    document[method]("auxclick",contactLink,true);
    document[method]("focusin",formStart);
  }
  function apply(value,save=false,initial=false) {
    const previous=choice;
    choice=signalOn()?"rejected":value;
    enabled=production&&!internal&&!signalOn()&&choice==="accepted";
    if(save)try{localStorage.setItem(key,choice)}catch{}
    window["ga-disable-"+gaId]=!enabled;
    listen(enabled);
    if (!enabled) {
      queue=[];
      runtime?.deactivate();
      if(choice==="rejected"||internal||previous==="accepted") { clearAttribution(); clearAnalyticsCookies(); }
      return;
    }
    // New acceptance starts a new consented first touch; do not reuse old attribution.
    if (!initial&&previous!=="accepted") { clearAttribution(); clearAnalyticsCookies(); }
    captureAttribution();
    if(runtime)runtime.activate();else ensureRuntime();
  }
  function closeBanner() {
    if (banner) banner.hidden=true;
    if (opener?.dataset.ppsReopen==="true") {
      delete opener.dataset.ppsReopen; opener.focus({preventScroll:true});
    }
  }
  function openBanner(fromSettings=false) {
    if(!banner)return;
    if(banner.hidden)banner.hidden=false;
    if(accept&&accept.disabled!==signalOn())accept.disabled=signalOn();
    if(signal)signal.hidden=!signalOn();
    if(fromSettings){if(opener)opener.dataset.ppsReopen="true";reject?.focus({preventScroll:true});}
  }
  if(!release)return;
  apply(readChoice(),false,true);
  if(opener){opener.hidden=false;opener.addEventListener("click",()=>openBanner(true));}
  if(choice)closeBanner(); else openBanner();
  accept?.addEventListener("click",()=>{if(!signalOn()){apply("accepted",true);closeBanner();}});
  reject?.addEventListener("click",()=>{apply("rejected",true);closeBanner();});
  banner?.addEventListener("keydown",e=>{if(e.key==="Escape"&&opener?.dataset.ppsReopen==="true")closeBanner();});
  window.addEventListener("storage",e=>{if(e.key===key||e.key===null){apply(readChoice());if(choice)closeBanner();else openBanner();}});
})();
