export const hardWaterSources = [
  {
    name: "U.S. Geological Survey",
    label: "Hardness of water",
    url: "https://www.usgs.gov/water-science-school/science/hardness-water",
  },
  {
    name: "City of Coeur d'Alene",
    label: "Water quality reports",
    url: "https://www.cdaid.org/government/departments/water/water-quality-reports/",
  },
  {
    name: "Hayden Lake Irrigation District",
    label: "Quality reports",
    url: "https://www.haydenirrigation.com/your-water/quality-report/",
  },
] as const;

export const hardWaterSections: {
  id: string;
  heading: string;
  paragraphs: string[];
}[] = [
  {
    id: "what-it-is",
    heading: "What the table is measuring",
    paragraphs: [
      "Hardness is dissolved calcium and magnesium, reported as calcium carbonate. It is not a safety score. The U.S. Geological Survey's [hardness of water](https://www.usgs.gov/water-science-school/science/hardness-water) page sorts water in general terms: 0 to 60 mg/L as soft, 61 to 120 mg/L as moderately hard, 121 to 180 mg/L as hard, and more than 180 mg/L as very hard. The U.S. Environmental Protection Agency does not set a health limit for hardness. You notice it as scale on a shower door, soap that will not rinse, and a water heater that rumbles.",
      "North Idaho is not one number. Spirit Lake, Athol, Rathdrum, Post Falls, Coeur d'Alene, and Hayden sit on or beside the Rathdrum Prairie Aquifer, but the utility, the well, and sometimes the individual well inside one district are different samples. Sandpoint and Priest River are surface-water systems. Blanchard is mostly private wells. A county average, a softener-company map, or a national tap-water website is not what this page uses.",
      "Grains per gallon in the table are milligrams per liter divided by 17.1, rounded to the nearest tenth. Where a utility printed grains and not milligrams, the milligrams are that printed figure times 17.1, rounded to a tenth, and the grains column is then calculated again from those milligrams. That second step can move the grains figure by a tenth from the number printed on the report. The report is the source. The table is the conversion.",
    ],
  },
  {
    id: "table-notes",
    heading: "How to read the rows we published",
    paragraphs: [
      "Coeur d'Alene's row is the City of Coeur d'Alene system. The city's [2025 Water Quality Report](https://www.cdaid.org/media/qi1fcbzg/ccr2025.pdf) prints hardness in grains per gallon: low 7.92, high 8.54, average 8.25, three sample sites, on a line dated May 19, 2026. The report itself is titled as the 2025 report. Multiplying 8.25 by 17.1 gives 141.1 mg/L. The grains column then shows 8.3, because 141.1 divided by 17.1 rounds to 8.3. On the USGS bands, 141.1 mg/L is hard.",
      "Hayden is not one water system. Depending on the address, water may come from Hayden Lake Irrigation District, another district, or a private well. The two Hayden rows are wells inside the Hayden Lake Irrigation District [2025 drinking water quality report](https://www.haydenirrigation.com/wp-content/uploads/2026/05/2025-Consumer-Confidence-Report.pdf), not a citywide average. The district says its water ranges from moderately hard to hard. The mineral table prints calcium, magnesium, and a hardness column that is not labeled with units.",
      "Well 1 prints hardness 70.1 next to calcium 20.2 and magnesium 4.8. That hardness matches calcium and magnesium calculated as calcium carbonate in milligrams per liter, so the row is published as 70.1 mg/L, which is moderately hard. Larix Well 4 prints 221 next to calcium 39.8 and magnesium 29.6, which matches the same way, so that row is published as 221 mg/L, very hard on the USGS bands. Dakota wells 1, 2, and 3 print 4.57, and Caring Well 5 prints 8.13. Those two figures do not match the calcium and magnesium in the same rows if they are milligrams per liter, and they are not labeled as grains either. They are omitted rather than guessed. If your Hayden address is on a different system, use that system's report. We did not find a hardness number in the Hayden Orchards 2025 report we reviewed, so that system has no row.",
      "A softener has to be set to the water at the house, not to a neighboring well. If two wells in one district already span 70.1 to 221 mg/L, a single \"Hayden number\" would size the unit wrong. When we install a [water softener](/services/water-softeners/), we test at the house.",
    ],
  },
  {
    id: "omitted",
    heading: "Towns with no row, and why",
    paragraphs: [
      "If a town is missing, we did not find a hardness number in that water system's own consumer confidence report or water quality report. A blank is not a claim that the water is soft. It means the published report we could read did not include the figure, so this page will not invent one.",
      "Spirit Lake's city system did not have a hardness result in a city report we could verify, so there is no Spirit Lake row. Athol's [2026 annual drinking water report](https://www.cityofathol.us/documents/2026_Athol_Consumer_Confidence_Report.pdf) lists arsenic, nitrate, fluoride, and uranium. It does not list hardness. The row is omitted. The report is still the right place to read what the city did test.",
      "Rathdrum publishes water quality reports on the city site, including the [Water Quality Reports page](https://www.rathdrum.gov/newsview.aspx?nid=6731). We could not read a hardness number from that page for this update, and we will not copy a figure from a water-softener site or a national tap-water database. Rathdrum is omitted until the city's own report can be quoted.",
      "Post Falls' water department page links its consumer confidence report at [postfalls.gov/245/Water](https://www.postfalls.gov/245/Water). The 2023 city report we reviewed lists regulated contaminants and does not list hardness. Some Post Falls addresses are on a different district than the city system. Check the name on the water bill before you assume the city report is yours. No Post Falls hardness number is published here.",
      "Sandpoint's drinking-water page, [sandpointidaho.gov](https://www.sandpointidaho.gov/our-community/page/drinking-water), posts the city's consumer confidence reports. The 2024 report's data table we reviewed covers disinfection byproducts, turbidity, lead, and copper. It does not list hardness. Sandpoint is omitted. Priest River's [water quality report page](https://priestriver-id.gov/water-quality-report) points at the city's reports. The 2024 Priest River report we reviewed also has no hardness line. Priest River is omitted. Both systems treat surface water, which can move with the season. A missing number is not a softness claim.",
      "Blanchard does not have a municipal hardness figure we could cite. Many properties there are on private wells. A well two lots away is not your well. Test the tap you drink from. The same is true for any house on a shared well or a small association system that does not publish a report.",
      "Data last checked December 9, 2026. Utilities replace these reports each year. If a newer PDF disagrees with the table, the newer PDF wins, and the table should be updated from that PDF rather than from a retelling of it.",
    ],
  },
  {
    id: "heaters",
    heading: "What hardness does to water heaters and fixtures",
    paragraphs: [
      "Calcium and magnesium drop out of solution when the water is heated. In a tank water heater they settle as sediment. The burner or the elements heat that layer instead of the water. The tank rumbles, recovery slows, and the steel under a failed anode sees more of the work. On a tankless heater the same minerals plate the heat exchanger. Flow drops and the unit scales up until it needs a descale or a failed exchanger.",
      "A [water heater](/services/water-heaters/) call here often includes the anode and a flush, not only a new part. A flush removes loose sediment. It does not descale a tankless exchanger or seal a tank that is already leaking. [Why a water heater is leaking](/blog/why-is-my-water-heater-leaking/) separates a fitting, the relief valve, condensation, and a failed tank. [Repair or replace](/blog/water-heater-repair-or-replace/) is the decision after we see which one it is. Fixtures show the same minerals as crust on a shower head and spots on glass.",
      "Manufacturer warranty periods vary. This page does not publish a water-heater lifespan for Kootenai County or Bonner County. A tank can fail inside a warranty or outlast one, and hardness is only one of the reasons. Age, installation, anode condition, and whether the tank leaked at a fitting or through the steel are the things we actually look at.",
    ],
  },
  {
    id: "softeners",
    heading: "What a softener does, and what it does not do",
    paragraphs: [
      "A salt or potassium softener trades calcium and magnesium for sodium or potassium by ion exchange. Sized to the hardness and the gallons the house uses, it keeps new scale from forming in the heater and on the fixtures. It does not remove bacteria, nitrate, arsenic, or lead. It does not fix a sewer backup, a leaking tank, or a well that has run low. It does not make a failed anode unnecessary on a tank you already own, though it slows the scale that makes that tank work harder.",
      "Salt-free conditioners are a different product. They are often sold for moderate hardness and they do not pull the minerals out the way ion exchange does. If a test is in the very-hard band, we say so before anyone buys the wrong box. The [Idaho Panhandle softener guide](/blog/water-softeners-idaho-panhandle/) covers salt and potassium in more detail. The install itself is on the [water softener](/services/water-softeners/) page.",
      "Set the unit from a test at your tap, or from the report for the system named on your bill, not from the hardest or softest well in the county. Coeur d'Alene's city average and Hayden Lake Irrigation District's Well 4 are both in this table, and they are not interchangeable. A house on a private well needs its own test even if the neighbor is on city water.",
      "If you already have a softener and the heater is still full of sediment, the unit may be bypassed, out of salt, or set to the wrong hardness. We check that before we blame the heater. A report is a snapshot of the system that printed it, not a lead test and not a price. The same rows are in [north-idaho-water-hardness.csv](/downloads/north-idaho-water-hardness.csv). Call 208-290-3889, Sunday through Friday, 7am to 5pm. Saturday is closed.",
    ],
  },
];
