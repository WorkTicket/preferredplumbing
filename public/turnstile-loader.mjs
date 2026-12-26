/** Bounded, retryable Turnstile readiness. Late callbacks cannot revive a failed attempt. */
export function createTurnstileLoader({ window, document, timeoutMs = 12000 }) {
  let loader;
  return function load() {
    if (loader) return loader;
    loader = new Promise((resolve, reject) => {
      let settled = false,
        script;
      const timer = setTimeout(
        () => finish(Error("Security check timed out")),
        timeoutMs,
      );
      function finish(error, api) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (script) {
          script.onload = null;
          script.onerror = null;
          if (error) script.remove();
        }
        if (error) reject(error);
        else resolve(api);
      }
      function ready() {
        if (settled) return;
        const api = window.turnstile;
        if (
          !api ||
          typeof api.ready !== "function" ||
          typeof api.render !== "function"
        ) {
          finish(Error("Security check unavailable"));
          return;
        }
        try {
          api.ready(() => finish(null, api));
        } catch (error) {
          finish(error);
        }
      }
      if (window.turnstile) {
        ready();
        return;
      }
      try {
        script = document.createElement("script");
        script.async = true;
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.onload = ready;
        script.onerror = () => finish(Error("Security check unavailable"));
        document.head.append(script);
      } catch (error) {
        finish(error);
      }
    }).catch((error) => {
      loader = undefined;
      throw error;
    });
    return loader;
  };
}
