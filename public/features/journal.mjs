/* V12: native lightweight scroll-timeline motion in CSS. All content remains visible. */
/* Premium journal: every resource remains discoverable, with fast local filtering and no network requests. */
(() => {
  const dir = document.querySelector(".editorial-directory");
  if (!dir) return;
  const input = dir.querySelector("#journal-search"),
    buttons = [...dir.querySelectorAll(".journal-filters button")],
    clear = dir.querySelector(".journal-clear"),
    reset = dir.querySelector(".journal-reset"),
    empty = dir.querySelector(".journal-empty"),
    status = dir.querySelector(".journal-status");
  const featured = dir.querySelector(".journal-featured"),
    library = dir.querySelector(".journal-directory"),
    all = [...dir.querySelectorAll("[data-article-route]")],
    grid = library.querySelector(".blog-grid"),
    fgrid = featured.querySelector(".blog-featured");
  const originalFeatured = [...fgrid.children],
    originalLibrary = [...grid.children],
    originalClasses = new Map(originalFeatured.map((c) => [c, c.className]));
  let topic = "all",
    query = "",
    wasActive = false;
  const normalize = (x) =>
    x
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9 ]+/g, " ")
      .trim();
  function filter() {
    const active = topic !== "all" || query.length > 0;
    dir.classList.toggle("journal-filter-active", active);
    if (active && !wasActive) {
      [...originalFeatured].reverse().forEach((c) => {
        c.className = "blog-card";
        grid.insertBefore(c, grid.firstChild);
      });
    } else if (!active && wasActive) {
      originalFeatured.forEach((c) => {
        c.className = originalClasses.get(c);
        fgrid.append(c);
      });
      originalLibrary.forEach((c) => grid.append(c));
    }
    wasActive = active;
    let count = 0;
    for (const c of all) {
      const ok =
        (topic === "all" || c.dataset.topics.split(" ").includes(topic)) &&
        normalize(c.textContent).includes(normalize(query));
      if (c.hidden !== !ok) c.hidden = !ok;
      if (ok) count++;
    }
    if (active) {
      grid.dataset.gridBalance = count === 4 ? "four" : count % 3 === 1 ? "two" : "three";
      grid.dataset.gridOdd = String(count % 2 === 1);
    } else {
      delete grid.dataset.gridBalance;
      delete grid.dataset.gridOdd;
    }
    const first = active && count % 2 === 1 ? grid.querySelector(":scope > .blog-card:not([hidden])") : null;
    for (const c of dir.querySelectorAll("[data-grid-first]")) {
      if (c !== first) delete c.dataset.gridFirst;
    }
    if (first) first.dataset.gridFirst = "true";
    if (featured.hidden !== active) featured.hidden = active;
    if (library.hidden !== (count === 0)) library.hidden = count === 0;
    if (empty.hidden !== (count !== 0)) empty.hidden = count !== 0;
    library.querySelector("h2").textContent = active
      ? "Matching articles."
      : "Explore all articles.";
    clear.hidden = !(topic !== "all" || query);
    status.textContent = active
      ? count + " matching resource" + (count === 1 ? "" : "s")
      : count + " articles and guides";
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.topic === topic)),
    );
  }
  function restore() {
    topic = "all";
    query = "";
    input.value = "";
    filter();
    input.focus();
  }
  input.addEventListener("input", () => {
    query = input.value.trim();
    filter();
  });
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      topic = b.dataset.topic;
      filter();
    }),
  );
  clear.addEventListener("click", restore);
  reset.addEventListener("click", restore);
  filter();
})();
