import type { ServiceTownContent } from "./types";

export const postFallsEmergencySeo = {
  title: "Same-Day Urgent Plumbing in Post Falls, ID",
  description:
    "Same-day urgent plumbing repairs in Post Falls, Sun–Fri 7am–5pm. Burst pipes, sewer backups, no hot water. Call 208-290-3889.",
  h1: "Same-Day Urgent Plumbing in Post Falls (Sun–Fri 7am–5pm)",
};

const phone = "[**208-290-3889**](tel:+12082903889)";

export const postFallsEmergency: ServiceTownContent = {
  path: "/services/emergency/post-falls-id/",
  serviceType: "Emergency plumbing",
  city: "Post Falls",
  region: "ID",
  stateName: "Idaho",
  eyebrow: "Post Falls same-day urgent plumbing",
  breadcrumb: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: "Emergency", href: "/services/emergency/" },
    { name: "Post Falls" },
  ],
  heroImage: "/assets/repairs-realistic.webp",
  heroSlug: "emergency",
  defaultIssue: "leak-repair",
  hoursAvailable: true,
  hoursNote: true,
  intro: [
    "A pipe just split in the crawlspace. Sewage is coming up through the basement floor drain. The water heater quit the morning your family arrived for the holidays. When something like that happens in Post Falls, you need a plumber who picks up the phone and gives you a straight answer about when they can get there.",
    `Preferred Plumbing Solutions is a family-owned, father-and-son plumbing company based in Spirit Lake. We're licensed, insured and bonded, and we've been in business since 2006. Our crew handles **same-day urgent plumbing repairs in Post Falls Sunday through Friday, 7am to 5pm**. We're closed Saturday and we are not a 24-hour service, so we'll always be upfront about that. Call ${phone} (calls and texts) as early in the day as you can, and we'll tell you honestly how soon a truck can be there.`,
  ],
  cta: `Plumbing emergency in Post Falls? Call or text Preferred Plumbing Solutions at ${phone}, Sunday–Friday 7am–5pm, or [request a free estimate](/contact/).`,
  sections: [
    {
      id: "what-counts-as-a-plumbing-emergency",
      heading: "What counts as a plumbing emergency",
      paragraphs: [
        "Not every plumbing problem needs a same-day visit. These ones usually do:",
      ],
      bullets: [
        "**Burst or leaking pipes.** Water running inside walls, ceilings or a crawlspace does damage within minutes.",
        "**Sewer or drain backups.** Wastewater coming up through tubs, floor drains or toilets is a health hazard. Read [what to do when your sewer backs up](/blog/what-to-do-when-sewer-backs-up/).",
        "**No hot water in winter.** In January, a dead water heater means cold showers and, in a rental or a house full of guests, a real problem. See [why water heaters leak](/blog/why-is-my-water-heater-leaking/).",
        "**Frozen pipes with no water at a fixture.** A frozen line can split as it thaws.",
        "**A toilet or fixture that won't stop running or overflowing.**",
        "**Smell of gas near a gas appliance.** Leave the building first and call your gas utility or 911 from outside. Once it's safe, we can repair the [gas line](/services/gas-line/).",
      ],
      trailing: [
        "Not sure if your problem can wait until tomorrow? Call and describe it. We'll tell you plainly whether it can wait.",
      ],
    },
    {
      id: "what-to-do-before-we-get-there",
      heading: "What to do before we get there",
      paragraphs: [
        "A few minutes of the right steps can save thousands of dollars in damage:",
      ],
      ordered: true,
      bullets: [
        "**Shut off the water.** Find your main shutoff. In most Post Falls homes it's in the basement, crawlspace, garage or a utility closet near where the line enters. If you're on a private well, also turn off the well pump breaker.",
        "**Cut power or gas to the water heater** if the leak is at the tank.",
        "**Open a low faucet** to drain pressure from the lines.",
        "**Keep everyone away from sewage** and don't run water or flush until the line is cleared.",
        "**Take photos** of the damage for your insurance company.",
      ],
      trailing: [
        "Our [burst pipe guide for Idaho winters](/blog/burst-pipe-winter-idaho-what-to-do/) walks through each step in more detail.",
      ],
      image: {
        src: "/assets/real-well-pump-system-1.webp",
        alt: "Well pump, pressure tank and shutoff valves installed by Preferred Plumbing Solutions",
        width: 1200,
        height: 1600,
      },
    },
    {
      id: "why-post-falls-homes-have-winter-plumbing-emergencies",
      heading: "Why Post Falls homes have winter plumbing emergencies",
      paragraphs: [
        "Post Falls has two very different housing types, and each fails in its own way.",
        "**Older homes downtown and near Spokane Street** often have aging supply lines, older drain pipe and crawlspaces that let cold air reach the plumbing. When a long cold snap settles over the Spokane River valley, these are the lines that freeze and split.",
        "**Newer subdivisions** in areas like Prairie Falls, The Highlands and Montrose usually have modern PEX plumbing, but hose bibs, lines in garages and pipes on exterior walls can still freeze. Water heaters in newer homes work hard in winter, because Post Falls sits over the Spokane Valley–Rathdrum Prairie Aquifer, where water tends to be hard. Mineral scale builds up in the tank and shortens its life. Our guide to [hard water in North Idaho](/guides/hard-water-north-idaho/) explains why.",
        "The [North Idaho frozen-pipe guide](/guides/frozen-pipes-north-idaho/) covers how to keep your lines from freezing this winter.",
      ],
    },
    {
      id: "what-we-handle-on-an-urgent-call",
      heading: "What we handle on an urgent call",
      bullets: [
        "**Burst pipe repair.** We find the failed section, repair it and check the rest of the run. If you suspect a leak you can't see, our [leak detection](/services/leak-detection/) service can track it down.",
        "**Drain and sewer backups.** We clear the blockage and tell you whether the line needs more work. See [drain cleaning](/services/drain-cleaning/) and [sewer line repair and replacement](/services/sewer-line/).",
        "**Water heater failures.** Repair when it makes sense, replacement when it doesn't. We install tank and [tankless water heaters](/services/tankless-water-heaters/) from brands like Rheem/Ruud, Bradford White, Rinnai and Navien. More on our [water heater services](/services/water-heaters/).",
        "**Frozen lines.** We thaw them safely and figure out why that line keeps freezing so it doesn't happen again next year.",
        "**Commercial calls.** Post Falls businesses along Seltice Way and the I-90 corridor can't sit closed with no water. See [commercial plumbing](/services/commercial/).",
      ],
      image: {
        src: "/assets/real-water-heater-replacement-1.webp",
        alt: "Tankless water heaters installed by Preferred Plumbing Solutions",
        width: 1200,
        height: 1600,
      },
    },
    {
      id: "honest-about-hours-and-pricing",
      heading: "Honest about hours and pricing",
      paragraphs: [
        "We'd rather tell you the truth up front than promise a midnight arrival we can't deliver. Emergency service runs Sunday through Friday, 7am to 5pm. If your problem happens overnight or on Saturday, shut off the water, take the steps above, and call us first thing when we open. Post Falls is a regular run from our Spirit Lake shop, and calling early gives us the best chance of fitting you in the same day.",
        "A same-day urgent call is priced differently from a scheduled visit. We explain what we found and what it will cost before any work begins. For planning ranges, see [how much a plumber costs in Spirit Lake](/blog/plumber-cost-spirit-lake-idaho/). For more on when to call, read [emergency plumbing: when to call](/blog/emergency-plumbing-when-to-call-spirit-lake/).",
      ],
    },
    {
      id: "areas-we-cover-in-and-around-post-falls",
      heading: "Areas we cover in and around Post Falls",
      paragraphs: [
        "We serve all of [Post Falls](/locations/post-falls-id/), including downtown, the riverfront near Q'emiln Park, Ross Point, Prairie Falls, The Highlands, Montrose, and west along Seltice Way toward the state line. The same crew covers [Coeur d'Alene](/locations/coeur-dalene-id/), [Hayden](/locations/hayden-id/), [Rathdrum](/locations/rathdrum-id/), Spirit Lake and the rest of North Idaho. See all [locations](/locations/).",
      ],
    },
  ],
  faqs: [
    {
      q: "Do you offer 24-hour emergency plumbing in Post Falls?",
      a: "No. We handle emergency calls Sunday through Friday, 7am to 5pm, and we're closed Saturday. If something fails after hours, shut off your main water and call us as soon as we open.",
    },
    {
      q: "How fast can you get to Post Falls?",
      a: `It depends on that day's schedule and where you are in town. Call ${phone} early in the day and we'll give you an honest arrival window. We won't promise a time we can't keep.`,
    },
    {
      q: "Where is the water shutoff in my Post Falls home?",
      a: "Usually where the water line enters the house: a basement wall, crawlspace, garage or utility closet. On a private well, also turn off the pump breaker. If you can't find it, tell us when you call and we'll help you look.",
    },
    {
      q: "Can I text you about an emergency?",
      a: `Yes. ${phone} accepts calls and texts. For an active leak, a call usually gets the fastest answer.`,
    },
    {
      q: "Do you charge for an estimate?",
      a: "Estimates are free. On an urgent call, we explain what we found and what the repair will cost before we start any work.",
    },
    {
      q: "Are you licensed and insured?",
      a: "Yes. Preferred Plumbing Solutions is licensed, insured and bonded, and has been family-owned since 2006.",
    },
  ],
  related: [
    { href: "/services/emergency/", label: "Emergency plumbing" },
    { href: "/locations/post-falls-id/", label: "Plumber in Post Falls" },
    { href: "/services/water-heaters/", label: "Water heater services" },
    { href: "/services/drain-cleaning/", label: "Drain cleaning" },
    {
      href: "/services/sewer-line/",
      label: "Sewer line repair and replacement",
    },
    {
      href: "/guides/frozen-pipes-north-idaho/",
      label: "North Idaho frozen-pipe guide",
    },
    {
      href: "/blog/burst-pipe-winter-idaho-what-to-do/",
      label: "Burst pipe guide for Idaho winters",
    },
    { href: "/contact/", label: "Request a free estimate" },
  ],
};
