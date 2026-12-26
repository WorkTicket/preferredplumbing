// Preview forms are deliberately inert; no network submission is ever attempted.
document.querySelectorAll("form[data-preview]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector("[role=status]").textContent =
      "Preview only. Your information was not sent.";
  });
  for (const input of form.querySelectorAll("input,select,textarea,button"))
    input.disabled = false;
});
// Progressive production intake: do not compete with the hero for a module
// needed below the fold. The native submit stays disabled until the real
// guarded module attaches. No request can escape during load or failure.
(() => {
  const forms = [...document.querySelectorAll("form[data-release-form]")];
  if (!forms.length) return;
  let loading,
    attempts = 0;
  const failureMessage =
    "The estimate form could not load. Focus a field to try again, or call 208-290-3889.";
  const load = () => {
    if (!loading && attempts < 4) {
      const modulePath =
        attempts === 0
          ? "/quote-intake.mjs"
          : `/quote-intake.mjs?retry=${attempts}`;
      attempts++;
      loading = import(modulePath)
        .then(() => {
          observer?.disconnect();
          forms.forEach((form) => {
            const status = form.querySelector("[role=status]");
            if (status?.textContent === failureMessage) status.textContent = "";
          });
        })
        .catch(() => {
          loading = undefined;
          forms.forEach((form) => {
            const status = form.querySelector("[role=status]");
            if (status) {
              const message =
                attempts < 4
                  ? failureMessage
                  : "The online estimate form is unavailable. Please call 208-290-3889.";
              const phone = "208-290-3889",
                at = message.indexOf(phone),
                link = document.createElement("a");
              link.href = "tel:+12082903889";
              link.textContent = phone;
              status.replaceChildren(
                message.slice(0, at),
                link,
                message.slice(at + phone.length),
              );
            }
          });
        });
    }
    return loading;
  };
  let observer;
  for (const form of forms) {
    form.addEventListener("submit", (e) => e.preventDefault());
    for (const input of form.querySelectorAll(
      "input:not([name=_honey]),select,textarea",
    ))
      input.disabled = false;
    form.addEventListener("focusin", load, { passive: true });
    form.addEventListener("pointerdown", load, { passive: true });
  }
  if (
    location.pathname === "/contact/" ||
    location.hash === "#estimate" ||
    !("IntersectionObserver" in window)
  )
    load();
  else {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) load();
      },
      { rootMargin: "800px" },
    );
    forms.forEach((form) => observer.observe(form));
  }
})();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document
      .querySelectorAll("details[open].menu,details[open].mobile-control")
      .forEach((d) => {
        d.open = false;
        d.querySelector("summary").focus();
      });
  }
});
document.addEventListener("click", (e) => {
  document
    .querySelectorAll("details[open].menu,details[open].mobile-control")
    .forEach((d) => {
      if (!d.contains(e.target)) d.open = false;
    });
});
// Desktop hover enhances the native details; touch and keyboard retain native behavior.
(() => {
  const canHover = matchMedia('(min-width:1011px)');
  const menu = document.querySelector('.nav-main details.menu');
  if (!menu) return;
  const summary = menu.querySelector('summary');
  const panel = menu.querySelector('.menu-panel');
  if (!summary || !panel) return;
  let hoverOwned = false, inside = false, closeTimer;
  const cancelClose = () => { clearTimeout(closeTimer); closeTimer = undefined; };
  const keyboardInside = () => panel.contains(document.activeElement) || summary.matches(':focus-visible');
  const closeIfOutside = () => {
    cancelClose();
    if (hoverOwned && !inside && !keyboardInside()) {
      menu.open = false; hoverOwned = false;
    }
  };
  const pointerEligible = e => canHover.matches && (e.pointerType === 'mouse' || (e.pointerType === 'pen' && e.buttons === 0));
  menu.addEventListener('pointerenter', e => {
    if (!pointerEligible(e)) return;
    inside = true; cancelClose();
    if (!menu.open) { hoverOwned = true; menu.open = true; }
  });
  menu.addEventListener('pointerleave', e => {
    if (!pointerEligible(e)) return;
    inside = false; cancelClose();
    if (hoverOwned) closeTimer = setTimeout(closeIfOutside, 220);
  });
  summary.addEventListener('click', e => {
    cancelClose();
    // First pointer activation of a hover-open menu commits it open.
    if (hoverOwned && menu.open && e.detail > 0 && canHover.matches) e.preventDefault();
    hoverOwned = false;
  });
  menu.addEventListener('focusout', () => {
    queueMicrotask(() => { if (!inside && !menu.contains(document.activeElement)) closeIfOutside(); });
  });
  menu.addEventListener('toggle', () => { if (!menu.open) { cancelClose(); hoverOwned = false; } });
  canHover.addEventListener('change', () => {
    cancelClose(); inside = false;
    if (!canHover.matches && hoverOwned) { menu.open = false; hoverOwned = false; }
  });
})();

const pathname = location.pathname;
if (pathname.includes("/services/")) {
  let slug = pathname.split("/services/")[1].split("/")[0];
  let value = slug.replaceAll("-", " ").toLowerCase();
  let select = document.querySelector("form[data-quote] select");
  if (select) {
    let option = [...select.options].find(
      (o) => o.value.toLowerCase() === value,
    );
    if (option) select.value = option.value;
  }
}
/* Preview intake: honor explicit query parameters before route inference. No network submission. */
(() => {
  const params = new URLSearchParams(location.search),
    form = document.querySelector("form[data-quote]");
  if (!form) return;
  const serviceInput = form.querySelector("[name=service]"),
    townInput = form.querySelector("[name=town]");
  const pieces = location.pathname.split("/").filter(Boolean);
  const townNames = {
    "spirit-lake-id": "Spirit Lake",
    "rathdrum-id": "Rathdrum",
    "coeur-dalene-id": "Coeur d’Alene",
    "athol-id": "Athol",
    "hayden-id": "Hayden",
    "post-falls-id": "Post Falls",
    "sandpoint-id": "Sandpoint",
    "blanchard-id": "Blanchard",
    "priest-river-id": "Priest River",
    "oldtown-id": "Oldtown",
    "clark-fork-id": "Clark Fork",
    "newport-wa": "Newport",
    "chattaroy-wa": "Chattaroy",
    "mead-wa": "Mead",
    "moscow-id": "Moscow",
  };
  let s = params.get("service") || (pieces[0] === "services" ? pieces[1] : "");
  let t = params.get("town") || townNames[pieces.at(-1)];
  const normal = (x) =>
    x
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const aliases = {
    "radiant-floor-heating": "radiant-heat",
    "heated-driveways-snow-melt": "heated-driveways",
    "water-heater": "water-heaters",
  };
  if (s && serviceInput) {
    s = aliases[s] || normal(s);
    let option = [...serviceInput.options].find((o) => normal(o.value) === s);
    if (option) serviceInput.value = option.value;
  }
  if (t && townInput) townInput.value = t.slice(0, 80);
  let builder;
  function update() {
    const v = normal(serviceInput?.value || "");
    const active = [
      "new-construction",
      "radiant-heat",
      "heated-driveways",
      "commercial",
      "remodels",
      "kitchen-remodels",
      "bathroom-remodels",
    ].includes(v);
    if (!builder && !active) return;
    if (!builder) {
      builder = document.createElement("fieldset");
      builder.className = "planning-fields";
      builder.innerHTML =
        '<legend>Planning details (optional)</legend><label>Project stage<select name="project-stage"><option value="">Select stage</option><option>Exploring options</option><option>Design / plans</option><option>Rough-in / surface preparation</option><option>Replacement / retrofit</option></select></label><label>Timing or milestone<input name="preferred-timing" placeholder="e.g. Planning for spring"></label><label>Plans available?<select name="plans"><option value="">Not sure yet</option><option>Yes</option><option>No</option></select></label>';
      serviceInput?.closest("label")?.after(builder);
    }
    builder.hidden = !active;
    builder
      .querySelectorAll("input,select")
      .forEach((i) => (i.disabled = !active));
  }
  serviceInput?.addEventListener("change", update);
  form.addEventListener("reset-complete", update);
  update();
})();
(() => {
  const dock = document.querySelector(".bottom"),
    hero = document.querySelector(".hero,.page-lead"),
    form = document.querySelector("#estimate"),
    footer = document.querySelector(".footer");
  if (!dock) return;
  const cta = dock.querySelector(".primary");
  if (cta && form) cta.setAttribute("href", "#estimate");
  const state = { hero: !!hero, form: false, footer: false },
    menu = document.querySelector("details.mobile-control");
  let observers = [],
    probe,
    resizeTimer;
  function sync() {
    const hidden = !!(state.hero || state.form || state.footer || menu?.open);
    if (dock.hidden !== hidden) dock.hidden = hidden;
  }
  function setup(height) {
    observers.forEach((o) => o.disconnect());
    observers = [];
    function watch(node, key, top, bottom) {
      if (!node) {
        state[key] = false;
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          state[key] = entry.isIntersecting;
          sync();
        },
        {
          rootMargin: `-${Math.round(top * height)}px 0px -${Math.round(bottom * height)}px 0px`,
          threshold: 0,
        },
      );
      observer.observe(node);
      observers.push(observer);
    }
    watch(hero, "hero", 0, 0.37);
    watch(form, "form", 0.1, 0.08);
    watch(footer, "footer", 0, 0.38);
  }
  function viewport() {
    if (!("IntersectionObserver" in window)) {
      dock.hidden = !!menu?.open;
      return;
    }
    probe?.disconnect();
    probe = new IntersectionObserver(([entry], observer) => {
      observer.disconnect();
      if (entry.rootBounds) setup(entry.rootBounds.height);
    });
    probe.observe(hero || document.documentElement);
  }
  viewport();
  addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(viewport, 100);
    },
    { passive: true },
  );
  menu?.addEventListener("toggle", sync);
})();
document.querySelectorAll("details.mobile-control").forEach((d) => {
  const sync = () => {
    if (d.open)
      document.documentElement.style.setProperty(
        "--mobile-menu-top",
        document.querySelector(".header").getBoundingClientRect().bottom + "px",
      );
  };
  d.addEventListener("toggle", sync);
  window.addEventListener("resize", sync);
  window.addEventListener(
    "scroll",
    () => {
      if (d.open) sync();
    },
    { passive: true },
  );
});

/* Responsive navigation state and active link. */
(() => {
  const route = location.pathname.replace(/\/$/, "") || "/";
  document.querySelectorAll(".nav-main a,.mobile-menu a").forEach((a) => {
    const href = a.getAttribute("href");
    if (
      href?.startsWith("/") &&
      (href.split("#")[0].replace(/\/$/, "") || "/") === route
    )
      a.setAttribute("aria-current", "page");
  });
  const menu = document.querySelector("details.mobile-control");
  if (menu) {
    const set = () => {
      document.documentElement.classList.toggle(
        "menu-open",
        menu.open && matchMedia("(max-width:1010px)").matches,
      );
    };
    menu.addEventListener("toggle", set);
    addEventListener("resize", set);
    set();
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.open = false;
      }),
    );
  }
})();

(() => {
  const progress = document.querySelector(".article-reading-progress"),
    article = document.querySelector(".blog-post-body,.guide-prose");
  if (!progress || !article) return;
  let pending = false;
  function update() {
    pending = false;
    let header = document.querySelector(".header").getBoundingClientRect(),
      r = article.getBoundingClientRect(),
      length = Math.max(1, r.height - innerHeight + header.bottom);
    let n = Math.min(1, Math.max(0, (header.bottom - r.top) / length));
    progress.style.top = Math.max(0, header.bottom) + "px";
    progress.style.opacity =
      r.top < header.bottom + 30 && r.bottom > header.bottom ? "1" : "0";
    progress.firstElementChild.style.transform = "scaleX(" + n + ")";
  }
  function queue() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) queue();
    });
    observer.observe(article);
  }
})();

/* V15: lead-intent events for the future approved GA4/GTM integration.
   No analytics script or network transport is loaded by this preview.
   Never include a customer name, phone, address, input value, or raw query string.
   A preview form submit is deliberately NOT a real lead/conversion. */
(() => {
  if (document.documentElement.dataset.release === "production") return;
  const route = location.pathname;
  function emit(event, fields = {}) {
    const detail = {
      event,
      page_path: route,
      environment: "private_preview",
      ...fields,
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(detail);
    window.dispatchEvent(new CustomEvent("preferred:lead-intent", { detail }));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const raw = a.getAttribute("href") || "";
    const position = a.closest(".bottom")
      ? "sticky_bar"
      : a.closest(".header")
        ? "header"
        : a.closest(".footer")
          ? "footer"
          : a.closest(".hero,.page-lead")
            ? "hero"
            : "content";
    if (/^tel:/i.test(raw)) emit("phone_click", { placement: position });
    else if (/^sms:/i.test(raw)) emit("text_click", { placement: position });
    else if (
      raw.includes("#estimate") ||
      raw === "/contact/" ||
      raw === "/contact"
    )
      emit("quote_cta_click", { placement: position });
  });
  const forms = document.querySelectorAll("form[data-preview]");
  forms.forEach((form) => {
    let started = false;
    form.addEventListener(
      "input",
      () => {
        if (!started) {
          started = true;
          emit("estimate_form_start");
        }
      },
      { passive: true },
    );
    form.addEventListener("submit", (e) => {
      if (form.checkValidity()) emit("preview_estimate_submit");
    });
  });
})();

/** Independent, optional route features. No noncritical module on unrelated pages. */
(() => {
  function feature(root, path, { near = false, replayMap = false } = {}) {
    if (!root) return;
    let pending,
      ready = false,
      attempts = 0,
      observer;
    function load() {
      if (ready) return Promise.resolve(true);
      if (pending) return pending;
      if (attempts >= 3) return Promise.resolve(false);
      const url = attempts === 0 ? path : `${path}?retry=${attempts}`;
      attempts++;
      pending = import(url)
        .then(() => {
          ready = true;
          observer?.disconnect();
          root.removeEventListener("focusin", load);
          root.removeEventListener("pointerdown", load);
          return true;
        })
        .catch(() => {
          pending = undefined;
          return false;
        });
      return pending;
    }
    root.addEventListener("focusin", load, { passive: true });
    root.addEventListener("pointerdown", load, { passive: true });
    if (replayMap)
      root.addEventListener("click", (event) => {
        const pin = event.target.closest?.(".pref-map-pin");
        if (
          ready ||
          !pin ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        )
          return;
        const href = pin.getAttribute("href");
        event.preventDefault();
        load().then((ok) => {
          if (ok)
            pin.dispatchEvent(
              new MouseEvent("click", {
                bubbles: true,
                cancelable: true,
                button: 0,
              }),
            );
          else if (href) location.assign(href);
        });
      });
    if (near && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) load();
        },
        { rootMargin: "800px" },
      );
      observer.observe(root);
    } else load();
  }
  if (document.querySelector("button.project,.v13-service-directory"))
    feature(document.querySelector("main"), "/features/directory.mjs");
  if (document.querySelector(".faqgroup,.hub-map"))
    feature(document.querySelector("main"), "/features/location-faq.mjs");
  feature(
    document.querySelector(".editorial-directory"),
    "/features/journal.mjs",
  );
  feature(document.querySelector(".pref-map-wrap"), "/features/home-map.mjs", {
    near: true,
    replayMap: true,
  });
})();

/* Motion after real scrolling: one compositor-friendly entrance per homepage chapter. */
(() => {
  if (location.pathname !== "/" || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let started = false;
  const start = () => {
    if (started) return; started = true;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 70) continue;
        entry.target.classList.add("pref-chapter-enter");
        entry.target.addEventListener("animationend", () => entry.target.classList.remove("pref-chapter-enter"), {once:true});
      }
    }, {threshold:0,rootMargin:"0px 0px -9% 0px"});
    document.querySelectorAll(".home-page .v6-service-section,.home-page .v6-family,.home-page .v13-planning,.home-page .v13-process,.home-page .v6-area,.home-page .pref-reviews,.home-page .v6-resources").forEach(el => observer.observe(el));
  };
  addEventListener("scroll", start, {once:true,passive:true});
})();
