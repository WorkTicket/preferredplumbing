import {
  isProductionHost,
  makePayload,
  accepted,
  ENDPOINT,
  SITE_KEY,
} from "./intake-contract.mjs";
const forms = [...document.querySelectorAll("form[data-release-form]")];
const prod = isProductionHost(
  location,
  document.documentElement.dataset.release,
);
import { createTurnstileLoader } from "./turnstile-loader.mjs";
const turnstileScript = createTurnstileLoader({ window, document });
function enable(form) {
  for (const el of form.querySelectorAll("input,select,textarea,button"))
    el.disabled = false;
}
for (const form of forms) {
  const submit = form.querySelector("button[type=submit]");
  const status = form.querySelector("[role=status]");
  const container = form.querySelector("[data-turnstile]");
  if (!submit || !status || !container) continue; // fail closed
  const say = (message) => {
    const phone = "208-290-3889",
      at = message.indexOf(phone);
    if (at < 0) {
      status.textContent = message;
      return;
    }
    const link = document.createElement("a");
    link.href = "tel:+12082903889";
    link.textContent = phone;
    status.replaceChildren(
      message.slice(0, at),
      link,
      message.slice(at + phone.length),
    );
  };
  if (!prod) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      say("Release candidate only. No information was sent.");
    });
    enable(form);
    continue;
  }
  let widget = null,
    token = "",
    busy = false,
    loading = false,
    retryNeeded = false;
  function resetSecurity() {
    token = "";
    retryNeeded = false;
    if (widget !== null && window.turnstile)
      try {
        window.turnstile.reset(widget);
      } catch {
        try {
          window.turnstile.remove(widget);
        } catch {}
        widget = null;
        container.replaceChildren();
      }
  }
  async function prepare(manualRetry = false) {
    if (loading) return;
    if (widget !== null && manualRetry && retryNeeded) resetSecurity();
    if (widget !== null) return;
    loading = true;
    try {
      const ts = await turnstileScript();
      widget = ts.render(container, {
        sitekey: SITE_KEY,
        appearance: "interaction-only",
        "response-field": false,
        retry: "never",
        callback: (t) => {
          token = t;
          retryNeeded = false;
          if (
            !busy &&
            status.textContent === "Please complete the security check."
          )
            say("Security check complete. You can submit your request.");
        },
        "expired-callback": resetSecurity,
        "error-callback": () => {
          token = "";
          retryNeeded = true;
          if (!busy)
            say(
              "Security check could not load. Please try again or call 208-290-3889.",
            );
          return true;
        },
        "timeout-callback": () => {
          token = "";
          retryNeeded = true;
          if (!busy)
            say(
              "Security check timed out. Please try again or call 208-290-3889.",
            );
        },
      });
    } catch {
      say(
        "Security check could not load. Please try again or call 208-290-3889.",
      );
    } finally {
      loading = false;
    }
  }
  form.addEventListener("focusin", () => prepare(), { passive: true });
  // Warm verification only when a visitor intends to use the form.
  // Keyboard users take the same path through focusin; submit still fails closed.
  form.addEventListener("pointerdown", () => prepare(), { passive: true });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy || !form.reportValidity()) return;
    if (!token) {
      say("Please complete the security check.");
      await prepare(true);
      return;
    }
    const fields = Object.fromEntries(new FormData(form).entries());
    const { data, errs, lead } = makePayload(
      fields,
      token,
      location.pathname,
      window.ppsAttribution?.() || {},
    );
    if (errs.length) {
      say(errs[0]);
      return;
    }
    busy = true;
    submit.disabled = true;
    form.setAttribute("aria-busy", "true");
    say("Sending your estimate request…");
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (accepted(response, result)) {
        say(
          "Thank you. Your estimate request was sent. We’ll get in touch during business hours.",
        );
        // The honeypot is not a qualified conversion, even if the Worker responds 200.
        if (!data._honey) window.ppsTrack?.("generate_lead", lead);
        form.reset();
        form.dispatchEvent(new Event("reset-complete"));
      } else
        say(
          response.status === 429
            ? "Too many requests. Please wait before trying again, or call 208-290-3889."
            : "We couldn’t send the estimate request. Please check the details, complete the security check again, or call 208-290-3889.",
        );
    } catch {
      say(
        "We couldn’t confirm that your request was sent. Please call 208-290-3889 before trying again.",
      );
    } finally {
      clearTimeout(timer);
      resetSecurity();
      busy = false;
      submit.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });
  // A form is interactive only once its submission guard is installed.
  enable(form);
}
