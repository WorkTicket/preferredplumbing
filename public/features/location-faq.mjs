/* Service-area map and FAQ controls, only loaded on pages that render them. */
(() => {
  const normalize = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const qgroup = document.querySelector(".faqgroup"),
    qbar = qgroup?.closest("section")?.querySelector(".filterbar");
  if (qgroup && qbar) {
    const questions = [...qgroup.querySelectorAll(":scope > details")];
    let active = "All questions",
      query = "";
    let search = document.createElement("input");
    search.type = "search";
    search.className = "service-search faq-search";
    search.placeholder = "Search plumbing questions";
    search.setAttribute("aria-label", "Search plumbing questions");
    qbar.before(search);
    let status = document.createElement("p");
    status.className = "filter-status";
    status.setAttribute("role", "status");
    qbar.after(status);
    function show() {
      let n = 0;
      for (const q of questions) {
        let match =
          (active === "All questions" || q.dataset.faqCategory === active) &&
          q.textContent.toLowerCase().includes(query.toLowerCase());
        if (q.hidden !== !match) q.hidden = !match;
        if (match) n++;
        else if (q.open) q.open = false;
      }
      status.textContent = n
        ? n + " questions"
        : "No matching questions. Try a different search.";
    }
    qbar.querySelectorAll("button").forEach((b) => {
      b.disabled = false;
      b.addEventListener("click", () => {
        active = b.textContent.trim();
        qbar
          .querySelectorAll("button")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        show();
      });
    });
    search.addEventListener("input", () => {
      query = search.value;
      show();
    });
    show();
  }
  const map = document.querySelector(".hub-map"),
    groups = document.querySelector(".hub-groups");
  if (map && groups) {
    const pins = [...map.querySelectorAll(".hub-pin")],
      items = [...groups.querySelectorAll("li")];
    const pinTown = (p) =>
      p.querySelector(".hub-pin-label")?.textContent.trim();
    const itemTown = (l) =>
      l.querySelector("a")?.textContent.trim() ||
      l.querySelector("span")?.childNodes[0]?.textContent.trim();
    const action = map.querySelector(".hub-town-action"),
      status = map.querySelector(".hub-map-active");
    const townRoutes = {
      spiritlake: "/locations/spirit-lake-id/",
      athol: "/locations/athol-id/",
      rathdrum: "/locations/rathdrum-id/",
      hayden: "/locations/hayden-id/",
      coeurdalene: "/locations/coeur-dalene-id/",
      postfalls: "/locations/post-falls-id/",
      sandpoint: "/locations/sandpoint-id/",
      blanchard: "/locations/blanchard-id/",
      priestriver: "/locations/priest-river-id/",
      oldtown: "/locations/oldtown-id/",
      clarkfork: "/locations/clark-fork-id/",
      newport: "/locations/newport-wa/",
      chattaroy: "/locations/chattaroy-wa/",
      mead: "/locations/mead-wa/",
      moscow: "/locations/moscow-id/",
    };
    function set(town) {
      if (!town) return;
      const k = normalize(town);
      pins.forEach((p) =>
        p.classList.toggle("is-active", normalize(pinTown(p) || "") === k),
      );
      items.forEach((l) =>
        l.classList.toggle("is-active", normalize(itemTown(l) || "") === k),
      );
      status.textContent =
        town +
        (k === "spiritlake"
          ? " · Local home base"
          : ["chattaroy", "mead"].includes(k)
            ? " · Address-specific inquiry"
            : " · Service-area community");
      action.href =
        townRoutes[k] ||
        "/contact/?town=" + encodeURIComponent(town) + "#estimate";
      action.textContent = townRoutes[k] ? "View " + town : "Ask about " + town;
    }
    pins.forEach((p) => {
      const town = pinTown(p);
      p.setAttribute("role", "button");
      p.addEventListener("pointerenter", () => set(town));
      p.addEventListener("focus", () => set(town));
      p.addEventListener("click", () => set(town));
      p.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          set(town);
        }
      });
    });
    items.forEach((l) => {
      let town = itemTown(l);
      l.addEventListener("pointerenter", () => set(town));
      l.addEventListener("focusin", () => set(town));
      l.addEventListener("click", () => set(town));
      l.addEventListener("keydown", (e) => {
        if (e.target === l && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          set(town);
        }
      });
    });
    set("Spirit Lake");
  }
})();
