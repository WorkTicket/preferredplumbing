/* V11 local map: accessible pins select a town and display the matching route. */
(() => {
  const map = document.querySelector(".pref-map-wrap");
  if (!map) return;
  const pins = [...map.querySelectorAll(".pref-map-pin")],
    town = map.querySelector(".map-detail-town"),
    copy = map.querySelector(".map-detail-copy"),
    label = map.querySelector(".map-detail-label"),
    link = map.querySelector(".map-detail-link"),
    linkText = link.querySelector(".map-detail-link-text");
  function select(pin) {
    const name = pin.dataset.town,
      base = pin.dataset.location === "spirit-lake-id";
    pins.forEach((p) => p.setAttribute("aria-current", String(p === pin)));
    town.textContent = name + ", ID";
    label.textContent = base ? "OUR HOME BASE" : "LOCAL SERVICE AREA";
    copy.textContent = base
      ? "Our local shop and the starting point for service across the region."
      : "Explore plumbing services in " +
        name +
        " and contact our shop to confirm your address.";
    link.href = pin.getAttribute("href");
    linkText.textContent = "Explore " + name;
  }
  pins.forEach((p) => {
    p.addEventListener("click", (e) => {
      e.preventDefault();
      select(p);
    });
    p.addEventListener("keydown", (e) => {
      if (e.key === " ") {
        e.preventDefault();
        select(p);
      }
    });
  });
})();
