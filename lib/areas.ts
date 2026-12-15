// Service-area pages at /areas/[city]. Add a city by adding an entry here.
// Keep the copy factual and general: no statistics, reviews or contractor names.

export type Area = {
  slug: string;
  city: string;
  state: string;
  parish: string;
  intro: string;
  concerns: { title: string; text: string }[];
};

export const areas: Area[] = [
  {
    slug: "slidell",
    city: "Slidell",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Slidell sits on the northeast shore of Lake Pontchartrain, close to the marshes and bayous that lead out to the Gulf. That location brings tropical storms and hurricanes, heavy summer rain and humid air most of the year. Roofs here need tight flashing, sound decking and good attic ventilation to hold up. When a storm passes, many homeowners and businesses need an inspection or repair at the same time, so knowing who to call ahead of time matters.",
    concerns: [
      { title: "Wind and storm damage", text: "Lifted or missing shingles, damaged flashing and debris impact after tropical weather." },
      { title: "Moisture and leaks", text: "Long stretches of humidity and rain can turn a small gap into rot or mold in the attic." },
      { title: "Post-storm inspections", text: "A documented inspection helps you understand the damage before you talk to your insurer." },
    ],
  },
  {
    slug: "mandeville",
    city: "Mandeville",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Mandeville stretches along the north shore of Lake Pontchartrain, from older homes near the lakefront to newer neighborhoods tucked under tall pines and live oaks. Overhanging branches drop leaves and needles that clog gutters and hold moisture on the roof, and storms can bring limbs down. Lakefront properties also take more wind. Whether your roof needs a repair or you are planning a replacement, we can match you with a contractor who knows these conditions.",
    concerns: [
      { title: "Trees and debris", text: "Pine needles and leaves trap water in valleys and gutters; falling limbs can puncture a roof." },
      { title: "Lakefront wind exposure", text: "Homes near the water may need stronger fastening and careful attention to edges and ridges." },
      { title: "Older lakefront homes", text: "Older roofs and decking may need more than a patch when it is time for work." },
    ],
  },
  {
    slug: "covington",
    city: "Covington",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Covington, the parish seat of St. Tammany, mixes a historic downtown with established neighborhoods and rural properties set among the pines. Older homes may have several layers of roofing, aging decking or details that need care to preserve. Heavy rain and the occasional tropical system test every roof, and shade from big trees keeps some roofs damp. We connect property owners with roofers who are comfortable with both historic buildings and newer construction.",
    concerns: [
      { title: "Historic and older homes", text: "Older structures may need decking repairs, careful tear-offs or materials that suit the home." },
      { title: "Shade and moss", text: "Roofs under heavy tree cover dry slowly and can grow moss or algae." },
      { title: "Heavy rain", text: "Gutters, downspouts and flashing need to keep up with sudden downpours." },
    ],
  },
  {
    slug: "madisonville",
    city: "Madisonville",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Madisonville is a small river town on the Tchefuncte River, near where it meets Lake Pontchartrain. Homes and businesses near the water face humid air, wind off the lake and the storms that move through southeast Louisiana. Metal fasteners, flashing and vents can wear faster in damp conditions. If your roof has a leak, storm damage or is simply getting older, we can help you find a contractor who works in the area.",
    concerns: [
      { title: "Waterfront humidity", text: "Damp air near the river and lake is hard on fasteners, flashing and roof vents." },
      { title: "Storm exposure", text: "Wind off the lake can lift shingles and loosen edge metal." },
      { title: "Metal roofing", text: "Many owners near the water consider metal roofs; a contractor can explain the trade-offs." },
    ],
  },
  {
    slug: "pearl-river",
    city: "Pearl River",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Pearl River is a small town in eastern St. Tammany Parish, near the Mississippi state line and the Honey Island Swamp. Many properties sit on larger, wooded lots, which means more trees close to the house and more debris on the roof. Hot, humid summers and strong storms are part of life here. We match homeowners, farms and small businesses with roofers who serve the area, from quick repairs to full replacements.",
    concerns: [
      { title: "Wooded lots", text: "Trees near the home can scrape shingles, clog gutters or fall during storms." },
      { title: "Outbuildings and shops", text: "Barns, workshops and metal buildings often need roof work too." },
      { title: "Heat and humidity", text: "Good attic ventilation helps a roof last longer and keeps the house cooler." },
    ],
  },
  {
    slug: "abita-springs",
    city: "Abita Springs",
    state: "LA",
    parish: "St. Tammany Parish",
    intro:
      "Abita Springs is a small town known for its springs and its cottages, set among tall pines just outside Covington. Many homes are older or have character worth keeping, and heavy tree cover means roofs stay shaded and damp. Pine needles build up in valleys and gutters, and storms bring down branches. We help homeowners find a roofer who will treat an older home with care, whether the job is a repair or a new roof.",
    concerns: [
      { title: "Pine needles and shade", text: "Debris and constant shade hold moisture against shingles and in gutters." },
      { title: "Older cottages", text: "Older homes may have aging decking or roof lines that need an experienced contractor." },
      { title: "Fallen limbs", text: "Storms can drop branches that crack shingles or damage the decking." },
    ],
  },
  {
    slug: "metairie",
    city: "Metairie",
    state: "LA",
    parish: "Jefferson Parish",
    intro:
      "Metairie sits between Lake Pontchartrain and the Mississippi River, in one of the most built-up parts of the region. Neighborhoods range from older ranch and raised homes to newer houses, and there are plenty of commercial buildings with flat or low-slope roofs. Hurricanes and strong thunderstorms are the main threats, along with heat and humidity that wear roofs down over time. We connect Metairie homeowners and businesses with roofers for repairs, replacements and inspections.",
    concerns: [
      { title: "Hurricane damage", text: "Wind can strip shingles and flashing; a quick inspection after a storm helps limit water damage." },
      { title: "Flat and low-slope roofs", text: "Shops, offices and some homes have flat roofs that need good drainage and regular checks." },
      { title: "Aging roofs", text: "Many homes are on an older roof; a contractor can tell you whether to repair or replace." },
    ],
  },
  {
    slug: "new-orleans",
    city: "New Orleans",
    state: "LA",
    parish: "Orleans Parish",
    intro:
      "New Orleans has some of the oldest and most varied homes in the country, from shotgun houses and Creole cottages to raised homes, apartment buildings and commercial properties. Older roofs may use slate, tile or metal, and properties in historic districts may need approval before exterior work. Hurricanes, heavy rain and constant humidity are hard on every roof. We help property owners find a roofer with the right experience for their building.",
    concerns: [
      { title: "Historic homes and materials", text: "Slate, tile and older metal roofs need contractors who know how to repair them properly." },
      { title: "Historic district rules", text: "Some neighborhoods require approval for exterior changes; your contractor can help with what is needed." },
      { title: "Storms and heavy rain", text: "Wind and downpours find weak spots in flashing, valleys and gutters." },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
