export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  steps?: string[];
};

export const frozenPipeSources = [
  {
    name: "American Red Cross",
    label: "Winter storm safety",
    url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm.html",
  },
  {
    name: "Ready.gov",
    label: "Winter weather",
    url: "https://www.ready.gov/winter-weather",
  },
  {
    name: "Insurance Institute for Business & Home Safety",
    label: "Winter Weather Ready guidance on frozen pipes",
    url: "https://ibhs.org/ibhs-news-releases/ibhs-winter-weather-ready-guide-provides-easy-to-do-actions-to-help-prevent-property-damage-from-colder-temperatures/",
  },
  {
    name: "National Weather Service Spokane",
    label: "Local forecast office",
    url: "https://www.weather.gov/otx/",
  },
] as const;

export const frozenPipeSections: GuideSection[] = [
  {
    id: "how-pipes-freeze",
    heading: "How pipes actually freeze here",
    paragraphs: [
      "A frozen pipe in North Idaho is rarely a mystery about the air temperature on the porch thermometer. It is a map of the house. The line that fails is the one the heat does not reach: a crawlspace that was vented for summer, a skirted cabin, a garage water heater, a well house, or a kitchen sink on an outside wall. Wind matters as much as the cold. A calm night at the lake and a windy night on an exposed lot are not the same load on the same pipe.",
      "Check the forecast before you leave a house empty. The [National Weather Service Spokane office](https://www.weather.gov/otx/) covers this part of the Panhandle. This guide does not quote a county frost depth. Kootenai County and Bonner County do not publish one official frost-depth number we could cite, and a third-party summary is not a substitute for the code the city or county has actually adopted. If a trench depth is part of a new [water line](/services/water-line/), we look up the adopted code for that jurisdiction instead of repeating a round number.",
      "Unheated crawlspaces are the usual failure on older Spirit Lake, Athol, and Rathdrum houses. Foundation vents that were opened for damp summer air stay open into January. The plumbing hangs in that moving air. A supply line against a rim joist, a dishwasher line, or a bath trap that was never boxed in will freeze while the living room still feels fine. If a line has already split, that is [emergency plumbing](/services/emergency/) during business hours, not a project for a torch.",
      "Vented skirting under manufactured homes and seasonal cabins does the same job as an open crawl, with less room to work. Wind blows under the skirt, the heat tape that was plugged in last fall has tripped, and the first clue is a dry faucet. Look at the skirt vents, the heat tape breaker, and whether the skirt is actually closed before you assume the well failed.",
      "Garages freeze pipes in two ways. The overhead door leaks wind, and people turn the garage heat off because they are not living in there. A [water heater](/services/water-heaters/) set on the garage slab, a laundry box on the garage wall, or a hose bib piped through that wall will ice up while the house is warm. If the heater itself is in the garage, a frozen inlet does not mean the tank has failed. Thaw the line before you replace the appliance.",
      "Well houses and pump rooms are their own buildings. The pressure tank, the pressure switch, and the pitless adapter area have to stay above freezing even when the cabin is empty. A burned-out heat lamp or a door that does not latch is enough. We see this on acreage around Spirit Lake, Blanchard, and Priest River more than on in-town lots with city water. A cracked tank or a split fitting at the well is a [water line](/services/water-line/) repair, and it is cheaper to find in October than after the pump has run dry.",
      "Exterior-wall kitchens and baths fail at the sink that sits on the outside wall, often under a window. The cabinet is a closed box of cold air. The [Insurance Institute for Business & Home Safety](https://ibhs.org/ibhs-news-releases/ibhs-winter-weather-ready-guide-provides-easy-to-do-actions-to-help-prevent-property-damage-from-colder-temperatures/) tells homeowners to open those cabinet doors on cold nights so room heat can reach the pipes, and to keep the thermostat from being set extremely low when the house is empty. IBHS specifically recommends at least 55°F in an unoccupied home during freezing weather. That is their national guidance, not a local code citation.",
      "Hose bibs are the simple one people still miss. A frost-proof sillcock only works if the hose is off and the inside valve, if there is one, is used the way it was installed. Leave a hose attached and the bib cannot drain back. Shut the interior valve, open the bib, and drain it before a cold snap. If the bib is the old kind that holds water in the wall, shut it off inside and drain it. A split bib dumps water into the wall cavity, which is how a small outside drip becomes drywall work.",
    ],
  },
  {
    id: "cabins",
    heading: "Seasonal cabin and vacation-home winterizing",
    paragraphs: [
      "Spirit Lake, Bayview, Priest River, and Blanchard have a lot of houses that are empty from the first hard freeze until spring. Bayview is in the area we serve and does not have its own town page. The other three do: [Spirit Lake](/locations/spirit-lake-id/), [Priest River](/locations/priest-river-id/), and [Blanchard](/locations/blanchard-id/). A cabin winterization is a shut-off and a drain-down, done in order, not a thermostat turned down on the way to the car.",
      "Do this while you can still get to the well house and the crawl. Ice on the access road is how a simple visit becomes a burst line you cannot reach. If the house is on a well, the pump and the pressure tank are part of the job. If it is on city or district water, you still have a main valve, a water heater, traps, and hose bibs.",
      "IBHS says that if you will be away for more than a week while freezing weather is in the forecast, close the main valve slowly and let a couple of faucets on the lowest floor drain. That is the right shape of the job. The local version has a few more stops because of wells, skirted floors, and water heaters left in unheated rooms.",
    ],
    steps: [
      "Find the main shutoff and close it slowly. On a well, also shut the pump breaker so the pump cannot run against a closed valve or a drained tank.",
      "Open the highest and lowest faucets, hot and cold, so the lines can drain. Start at the highest fixture and finish at the lowest hose bib or the drain at the water heater.",
      "Shut off and drain every hose bib. Remove hoses first. If there is an indoor shutoff for the bib, close that and open the outside handle.",
      "Set the water heater to off. For a tank, close the cold inlet if it has a valve, attach a hose to the drain, and empty the tank to a floor drain or outside if the hose will not freeze while you do it. A full tank left in an unheated room can split. Do not turn the power or gas back on until the tank is full again.",
      "Drain or protect traps that sit in outside walls, crawlspaces, or skirted floors. A trap that still holds water can freeze and crack. Toilets need the supply stopped and the tank and bowl emptied if the room will not stay heated. Follow the fixture manufacturer's instructions for any additive, and read the next section before you pour anything into a trap.",
      "Walk the well house or pump room. Confirm the door latches, the heat source works, and the pressure tank is not sitting in open wind. Leave a note on the panel that says the system is drained, so the next person does not fire the pump into an empty house.",
      "Leave cabinet doors open on exterior-wall sinks if someone will keep the heat on at a setback. If nobody will be there to notice a problem, drained lines are safer than a setback thermostat and a hope.",
    ],
  },
  {
    id: "antifreeze",
    heading: "What not to do with antifreeze",
    paragraphs: [
      "Automotive antifreeze does not belong in a drinking-water system. Ethylene glycol products made for engines are poisonous, and they are not labeled for potable plumbing. Do not pour them into a toilet, a trap, a water heater, or a supply line.",
      "Some products are sold for plumbing and RV water systems and say on the label that they are rated for potable water. Use one of those only if you can read that the label rates it for drinking-water systems, and follow that manufacturer's directions for where it goes and how you flush it out in the spring. If the label is unclear, or you cannot tell ethylene glycol from a potable-rated product, do not guess. Ask your plumber before you pour anything into the pipes.",
      "Antifreeze is not a substitute for a shutoff and a drain-down. It does not protect a pressurized line you left full, and it does not fix a heat tape that is unplugged. On a cabin we winterize, the sequence above is the job. A product in a trap is a last step for a fixture that cannot be fully emptied, not the whole plan.",
    ],
  },
  {
    id: "checklist",
    heading: "Cold-night checklist",
    paragraphs: [
      "Use this the evening before a cold snap, and again if you are leaving for the weekend. A one-page version you can print is the [North Idaho freeze checklist (PDF)](/downloads/north-idaho-freeze-checklist.pdf). It has our phone number and hours on it: Sunday through Friday, 7am to 5pm, Saturday closed.",
      "The short version: know where the main shutoff is, get hoses off the bibs, open the cabinet doors on outside-wall sinks, keep the heat on in rooms that have plumbing, and look at the well house, the crawlspace or skirt, and the garage. If a faucet slows to a trickle, treat that as a freeze starting, not as low pressure you will check next week.",
      "[Ready.gov's winter weather page](https://www.ready.gov/winter-weather) is the federal overview for storms, power loss, and carbon monoxide. It is not a plumbing specification. The [Red Cross winter storm page](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm.html) is the same kind of general guidance. Use those for household safety. Use the steps on this page for the pipes.",
    ],
  },
  {
    id: "if-it-freezes",
    heading: "If a pipe freezes or bursts",
    paragraphs: [
      "If water is actively flowing, the first move is the main shutoff, not a phone call and not a towel. On most houses the main is where the water line enters: a crawlspace, a mechanical room, a closet near the front of the house, or a meter pit. On a well, it may be at the pressure tank. Close it clockwise. If you also have a pump, shut the breaker so it does not keep running.",
      "We're closed Saturday; if water is actively flowing and you can't shut it off, call your water utility or emergency services. During Sunday through Friday, 7am to 5pm, call us at [208-290-3889](tel:2082903889) and we will tell you the soonest we can be there. We do not offer overnight service. A flowing break does not wait until Monday if today is Saturday and you cannot stop the water. The utility or emergency services are the right call in that case.",
      "If the pipe is frozen but not leaking, open the faucet it serves so melt water and steam have somewhere to go. Warm the pipe slowly with a hair dryer, moving it along the line. Do not use a torch, an open flame, or a heat gun that can scorch wood or ignite insulation. A torch on a frozen line is how a freeze becomes a house fire, and it is how a closed pipe splits when the ice turns to steam with nowhere to go. If you cannot find the frozen section, or the pipe is inside a wall, stop and call during business hours rather than opening the wall with a heater running.",
      "After the water is off, kill power to outlets and appliances the water has reached. Move what you can. Do not turn the water back on until someone has found the split. When we repair a freeze we look at the rest of that cold zone, not only the piece that already failed. The first-minutes version is [what to do when a pipe bursts](/blog/burst-pipe-winter-idaho-what-to-do/). Use this guide before the cold arrives.",
      "[Emergency plumbing](/services/emergency/) from our Spirit Lake shop runs Sunday through Friday, 7am to 5pm. How soon a truck can leave depends on the day's jobs and where the house is. We will say so on the phone. We will not quote a response time we cannot keep.",
    ],
  },
  {
    id: "radiant",
    heading: "Heated driveways and radiant systems in winter",
    paragraphs: [
      "A [hydronic heated driveway](/services/heated-driveways/) and [radiant floor heat](/services/radiant-heat/) are closed loops, not the same as the domestic water that freezes in a crawlspace. They still care about power and about glycol where a loop can sit cold during an outage. If the boiler or the circulator is off and the loop is plain water in a place that can freeze, treat that as a freeze risk and call during business hours before you fire the system into a frozen loop.",
      "Snow-melt tubing belongs under the slab, with insulation and a control that starts from a sensor, not from someone noticing ice that has already packed down. That design work happens at the pour. It is not a cold-night fix. If you already have a system and a zone will not heat, check the breaker and the boiler fault light, then call. Do not keep resetting a boiler that is short-cycling.",
      "Radiant floors in a heated room are usually the last pipes to freeze, because they are in the warm part of the house. The risk is an unheated addition, a loop that runs through a garage slab, or a vacation home where the heat was turned off. The [snow-load note for Spirit Lake and Coeur d'Alene](/blog/heated-driveway-snow-loads-spirit-lake/) covers how those systems are sized. It is not a substitute for looking at the boiler you already have.",
    ],
  },
  {
    id: "sources",
    heading: "Sources",
    paragraphs: [
      "General winter safety, not a local plumbing code: the [American Red Cross winter storm page](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm.html) and [Ready.gov winter weather](https://www.ready.gov/winter-weather/). Pipe-protection steps cited above, including open cabinets, a 55°F setback, knowing the shutoff, and draining the lowest faucets when you will be gone more than a week in a freeze, come from the [IBHS Winter Weather Ready guidance](https://ibhs.org/ibhs-news-releases/ibhs-winter-weather-ready-guide-provides-easy-to-do-actions-to-help-prevent-property-damage-from-colder-temperatures/). Forecasts: [National Weather Service Spokane](https://www.weather.gov/otx/).",
      "Nothing on this page states a Kootenai County or Bonner County frost depth. If you need a burial depth for a new line, use the code adopted by that city or county, not a blog summary. We will look it up with you when we bid a [water line](/services/water-line/) or a new-construction underground.",
      "Preferred Plumbing Solutions is owner-operated in Spirit Lake, Idaho 83869. Hours are Sunday through Friday, 7am to 5pm. Saturday is closed. Phone [208-290-3889](tel:2082903889).",
    ],
  },
];
