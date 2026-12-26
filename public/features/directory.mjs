// Lazy native gallery dialog: create it only when a visitor opens a photo.
(() => {
  const buttons = [...document.querySelectorAll("button.project")];
  if (!buttons.length) return;
  let dialog, trigger;
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "preview-dialog";
    dialog.innerHTML =
      '<button type="button" aria-label="Close photo">Close ×</button><img alt=""><p></p>';
    document.body.append(dialog);
    dialog
      .querySelector("button")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => trigger?.focus());
    return dialog;
  }
  for (const button of buttons) {
    button.disabled = false;
    button.addEventListener("click", () => {
      const img = button.querySelector("img");
      if (!img) return;
      trigger = button;
      const modal = ensureDialog();
      modal.querySelector("img").src = img.currentSrc || img.src;
      modal.querySelector("img").alt = img.alt;
      modal.querySelector("p").textContent = img.alt;
      modal.showModal();
    });
  }
})();
document.querySelectorAll(".filterbar").forEach((bar) => {
  let section = bar.closest("section");
  let services = [...section.querySelectorAll("article.service")],
    projects = [...section.querySelectorAll("button.project")];
  let items = services.length ? services : projects;
  if (!items.length) return;
  let active = bar.querySelector("button")?.textContent.trim() || "",
    query = "";
  let status = document.createElement("p");
  status.className = "filter-status";
  status.setAttribute("role", "status");
  bar.after(status);
  let category = {
    Repairs: [
      "emergency",
      "drain-cleaning",
      "leak-detection",
      "sewer-line",
      "water-line",
      "gas-line",
      "septic-systems",
    ],
    Heating: ["radiant-heat", "heated-driveways"],
    Water: [
      "water-heaters",
      "tankless-water-heaters",
      "water-softeners",
      "water-line",
    ],
    Building: ["new-construction", "commercial", "gas-line", "septic-systems"],
    Remodeling: [
      "remodels",
      "kitchen-remodels",
      "bathroom-remodels",
      "toilets-faucets",
      "bathtubs-showers",
      "dishwashers",
    ],
  };
  function show() {
    let shown = 0;
    if (section.classList.contains("v13-service-directory"))
      section.classList.toggle(
        "v13-filter-active",
        !!query || !active.toLowerCase().startsWith("all"),
      );
    items.forEach((x) => {
      let all = active.toLowerCase().startsWith("all"),
        matches =
          all ||
          (services.length
            ? category[active]?.some((s) =>
                x
                  .querySelector("a")
                  ?.getAttribute("href")
                  .includes(s + "/"),
              )
            : x.querySelector(".project-info span")?.textContent.trim() ===
              active);
      let visible =
        !!matches && x.textContent.toLowerCase().includes(query.toLowerCase());
      if (x.hidden !== !visible) x.hidden = !visible;
      const display = visible ? "" : "none";
      if (x.style.display !== display) x.style.display = display;
      if (visible) shown++;
    });
    section.querySelectorAll(".v11-service-group").forEach((g) => {
      const hidden = ![...g.querySelectorAll("article.service")].some(
        (a) => !a.hidden,
      );
      if (g.hidden !== hidden) g.hidden = hidden;
    });
    status.textContent = shown
      ? shown +
        (services.length ? " service" + (shown === 1 ? "" : "s") : " results")
      : "No matching services. Try a different search or category.";
  }
  bar.querySelectorAll("button").forEach((b) => {
    b.disabled = false;
    b.onclick = () => {
      active = b.textContent.trim();
      bar
        .querySelectorAll("button")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      show();
    };
  });
  if (services.length) {
    let inp = document.createElement("input");
    inp.type = "search";
    inp.className = "service-search";
    inp.placeholder = "Search plumbing services";
    inp.setAttribute("aria-label", "Search plumbing services");
    bar.before(inp);
    inp.addEventListener("input", () => {
      query = inp.value;
      show();
    });
    if (section.classList.contains("v13-service-directory"))
      document.querySelectorAll(".v13-intent-nav a").forEach((a) =>
        a.addEventListener("click", () => {
          if (query || !active.toLowerCase().startsWith("all")) {
            inp.value = "";
            query = "";
            bar.querySelector("button").click();
          }
        }),
      );
  }
  show();
});
