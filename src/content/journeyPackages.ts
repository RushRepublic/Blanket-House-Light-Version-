import type { StaticImageData } from "next/image";
import { img } from "./images";

// ---------------------------------------------------------------------------------------------
// PLACEHOLDER CONTENT. The package mix, wording and prices below are sample content for review.
// When the client confirms the packages, edit this file only:
//   - set `packagesConfirmed` to true (this hides the "indicative" notice on the page)
//   - update each package's nights, resorts, itinerary, inclusions and `fromPrice`
// ---------------------------------------------------------------------------------------------
export const packagesConfirmed = false;

export const journeyPage = {
  // Keyword and URL come from the client's SEO sheet (Journeys row: "Best time to visit kerala").
  // The page file is src/app/journeys; next.config.ts serves it at this URL (the sheet's slug, spelled as given).
  path: "/best-time-to-voisit-kerala",
  keyword: "Best time to visit Kerala",
  metaTitle: "Best time to visit Kerala: Munnar and Thekkady stays",
  metaDescription:
    "Plan the best time to visit Kerala. See what Munnar and Thekkady are like in every season, then choose a multi-resort stay of 2 to 6 nights across the hills and the forest.",
  h1: "Best time to visit Kerala",
  intro:
    "Kerala's hills and forests change with every season, and Munnar and Thekkady each have their own best months. Pair both in one trip: these sample journeys split your nights between our resorts, with the drive south planned for you.",
  packagesHeading: "Sample journeys across Munnar and Thekkady",
  packagesIntro: "These journeys split your nights between our resorts, with the drive south planned for you.",
  currency: "₹",
  priceUnit: "per couple, twin sharing",
  notice:
    "The packages below are samples with indicative rates. Final packages and prices are being confirmed, so please enquire for the latest offer.",
  driveNote: "The drive between Munnar and Thekkady takes about four hours through tea estates, cardamom hills and spice plantations.",
};

// Broad season guide for the page. Month-by-month detail lives on the /seasons pages.
export const seasonGuide = [
  {
    name: "October to February",
    label: "Cool and clear",
    best: "Best overall",
    munnar: "Cool, bright days and misty mornings, with tea hills at their sharpest. Winter evenings can be cold.",
    thekkady: "Dry forest trails and comfortable days, the most reliable months for wildlife and spice-garden walks.",
    tip: "The busiest and most popular months, especially Christmas and New Year, so book early.",
  },
  {
    name: "March to May",
    label: "Warm and lively",
    best: "Good for families",
    munnar: "Pleasant, with spring flowers and school-holiday crowds. Afternoons can be warm.",
    thekkady: "The warmest months. Plan outings for early morning and evening, with Vishu and festival season in April.",
    tip: "Pre-monsoon showers cool the evenings in May.",
  },
  {
    name: "June to September",
    label: "Monsoon green",
    best: "Best for slow stays",
    munnar: "Waterfalls at full flow, deep green hills and low cloud. Peaceful, with fewer visitors.",
    thekkady: "Lush forest and quiet lakes. A fine time for Ayurveda, reading and watching the rain from your deck.",
    tip: "Expect rain and some travel delays, with better room rates.",
  },
] as const;

export const seasonLinks = {
  munnar: { label: "Munnar month by month", href: "/seasons/january" },
  thekkady: { label: "Thekkady month by month", href: "/seasons/thekkady/january" },
};

export type Place = "Munnar" | "Thekkady";

export type Segment = {
  nights: number;
  place: Place;
  resort: string;
  image: StaticImageData;
  alt: string;
};

export type PackageTag = "journey" | "family" | "honeymoon";

export type JourneyPackage = {
  slug: string;
  tags: PackageTag[]; // which pages list this package
  name: string;
  tagline: string;
  bestFor: string;
  segments: Segment[];
  cover: { image: StaticImageData; alt: string };
  fromPrice: number; // placeholder
  highlights: string[];
  includes: string[];
  itinerary: { title: string; text: string }[];
};

const riverside = (nights: number): Segment => ({ nights, place: "Munnar", resort: "Blanket Riverside Resort & Spa", image: img.stayRiversideAerial, alt: "Blanket Riverside villas above the river in Munnar" });
const hotel = (nights: number): Segment => ({ nights, place: "Munnar", resort: "Blanket Hotel & Spa", image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of the cloud in Munnar" });
const days = (nights: number): Segment => ({ nights, place: "Thekkady", resort: "Blanket Days Resort & Spa", image: img.stayDaysAerial, alt: "Blanket Days among the forest trees in Thekkady" });

const common = ["Daily breakfast", "Transfer between the resorts", "Welcome drink on arrival"];

export const journeyPackages: JourneyPackage[] = [
  {
    slug: "weekend-hills-and-forest",
    tags: ["journey", "family"],
    name: "Weekend hills and forest",
    tagline: "One night in each place, for a short break that still feels like two trips.",
    bestFor: "Short breaks",
    segments: [riverside(1), days(1)],
    cover: { image: img.stayRiversideAerial, alt: "Blanket Riverside villas above the river in Munnar" },
    fromPrice: 22000,
    highlights: ["Bamboo rafting", "Tea tasting", "Spice plantation walk"],
    includes: common,
    itinerary: [
      { title: "Day 1: Munnar", text: "Check in at Blanket Riverside. Try bamboo rafting on the river and finish with a tea tasting." },
      { title: "Day 2: The drive south", text: "Leave after breakfast and drive through tea estates and cardamom hills to Thekkady. Evening walk in the forest." },
      { title: "Day 3: Thekkady", text: "A spice plantation walk before breakfast, then check out." },
    ],
  },
  {
    slug: "hills-to-forest",
    tags: ["journey", "honeymoon"],
    name: "Hills to forest",
    tagline: "Two nights in the mist of Munnar, then one in the forest of Thekkady.",
    bestFor: "Couples",
    segments: [hotel(2), days(1)],
    cover: { image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of the cloud in Munnar" },
    fromPrice: 36000,
    highlights: ["Waterfall views", "Ayurveda", "Herping tour"],
    includes: [...common, "One Ayurveda session per guest"],
    itinerary: [
      { title: "Day 1: Munnar", text: "Arrive at Blanket Hotel & Spa and settle in with views of the waterfall and tea hills." },
      { title: "Day 2: Munnar", text: "Slow morning, then an Ayurveda session. Evening by the infinity pool." },
      { title: "Day 3: The drive south", text: "Drive to Blanket Days through spice estates. Sunset from the hilltop deck." },
      { title: "Day 4: Thekkady", text: "Early herping tour with a naturalist, then check out." },
    ],
  },
  {
    slug: "forest-to-hills",
    tags: ["journey", "family"],
    name: "Forest to hills",
    tagline: "Begin among the trees of Thekkady and finish above the clouds in Munnar.",
    bestFor: "Families",
    segments: [days(2), riverside(1)],
    cover: { image: img.stayDaysAerial, alt: "Blanket Days among the forest trees in Thekkady" },
    fromPrice: 34000,
    highlights: ["Rope activities", "Nature walk", "River deck"],
    includes: common,
    itinerary: [
      { title: "Day 1: Thekkady", text: "Arrive at Blanket Days. Archery and the rope bridge in the afternoon." },
      { title: "Day 2: Thekkady", text: "A guided nature walk, then a free afternoon and a campfire in the evening." },
      { title: "Day 3: The drive north", text: "Drive to Munnar, climbing into the tea country. Evening on the riverside deck." },
      { title: "Day 4: Munnar", text: "Bamboo rafting before breakfast, then check out." },
    ],
  },
  {
    slug: "river-to-rainforest",
    tags: ["journey", "family"],
    name: "River to rainforest",
    tagline: "Two nights by the river and two in the forest, an even split for a proper stay.",
    bestFor: "Families and friends",
    segments: [riverside(2), days(2)],
    cover: { image: img.stayRiversideExterior132, alt: "Blanket Riverside on a green hillside above the river" },
    fromPrice: 52000,
    highlights: ["Fishing", "Cooking demonstration", "Zipline"],
    includes: [...common, "One guided activity at each resort"],
    itinerary: [
      { title: "Days 1 to 2: Munnar", text: "Two nights at Blanket Riverside with fishing, a cooking demonstration and time at the river." },
      { title: "Day 3: The drive south", text: "Scenic drive through the hills to Thekkady, with a stop at a spice estate on the way." },
      { title: "Days 3 to 4: Thekkady", text: "Two nights at Blanket Days. Zipline, a spice plantation walk and a candlelight dinner." },
    ],
  },
  {
    slug: "the-grand-hills-trail",
    tags: ["journey", "family"],
    name: "The grand hills trail",
    tagline: "All three Blanket resorts in six nights, from river to waterfall to forest.",
    bestFor: "Longer holidays",
    segments: [riverside(2), hotel(2), days(2)],
    cover: { image: img.stayMunnarEveningView, alt: "Evening view of Blanket Hotel & Spa among the tea hills" },
    fromPrice: 78000,
    highlights: ["All three resorts", "Ayurveda", "Candlelight dinner"],
    includes: [...common, "One Ayurveda session per guest", "One candlelight dinner"],
    itinerary: [
      { title: "Days 1 to 2: Blanket Riverside, Munnar", text: "The river, bamboo rafting and tea tasting." },
      { title: "Days 3 to 4: Blanket Hotel & Spa, Munnar", text: "Waterfall views, Ayurveda and a slow day among the tea hills." },
      { title: "Day 5: The drive south", text: "Drive to Thekkady through spice estates." },
      { title: "Days 5 to 6: Blanket Days, Thekkady", text: "Forest walks, a herping tour and a candlelight dinner to close the trip." },
    ],
  },
  {
    slug: "family-adventure-trail",
    tags: ["family"],
    name: "Family adventure trail",
    tagline: "Rope courses, archery and forest walks at Thekkady, then river games and a bamboo raft in Munnar.",
    bestFor: "Families with children",
    segments: [days(2), riverside(2)],
    cover: { image: img.stayDaysNest, alt: "Thatched Blanket Nest tree house rising above the forest canopy" },
    fromPrice: 46000,
    highlights: ["Kids play area", "Rope activities", "Bamboo rafting"],
    includes: [...common, "One guided family activity at each resort"],
    itinerary: [
      { title: "Days 1 to 2: Thekkady", text: "Blanket Days with rope activities, archery, a kids' play area and an easy guided nature walk." },
      { title: "Day 3: The drive north", text: "Drive to Munnar through the hills, with a stop for a spice-garden walk on the way." },
      { title: "Days 3 to 4: Munnar", text: "Blanket Riverside with bamboo rafting, fish feeding, board games and a campfire." },
    ],
  },
  {
    slug: "honeymoon-hills-and-forest",
    tags: ["honeymoon"],
    name: "Honeymoon hills and forest",
    tagline: "A honeymoon pavilion above the tea hills, then a private-pool villa in the forest.",
    bestFor: "Honeymooners",
    segments: [hotel(2), days(2)],
    cover: { image: img.daysHoneymoonPool, alt: "Guest relaxing in the private pool of the Honeymoon Villa" },
    fromPrice: 58000,
    highlights: ["Honeymoon Pavilion", "Honeymoon Villa", "Candlelight dinner"],
    includes: [...common, "One candlelight dinner", "Flower bed decoration on arrival"],
    itinerary: [
      { title: "Days 1 to 2: Munnar", text: "Blanket Hotel & Spa's Honeymoon Pavilion, with waterfall views and a couples' Ayurveda session." },
      { title: "Day 3: The drive south", text: "A slow drive through tea and spice country to Thekkady." },
      { title: "Days 3 to 4: Thekkady", text: "The Honeymoon Villa and its private pool at Blanket Days, with a candlelight dinner among the trees." },
    ],
  },
  {
    slug: "honeymoon-weekend",
    tags: ["honeymoon"],
    name: "Honeymoon weekend",
    tagline: "Three quiet nights: two in the clouds of Munnar and one in the forest.",
    bestFor: "Short honeymoons",
    segments: [hotel(2), days(1)],
    cover: { image: img.munnarSuiteBalcony, alt: "Guest on the Presidential Suite balcony above the waterfall" },
    fromPrice: 42000,
    highlights: ["Suite balcony", "Couples' Ayurveda", "Forest walk"],
    includes: [...common, "Flower bed decoration on arrival"],
    itinerary: [
      { title: "Days 1 to 2: Munnar", text: "A suite at Blanket Hotel & Spa, a slow morning and a couples' Ayurveda session." },
      { title: "Days 3 to 4: Thekkady", text: "Drive south to Blanket Days for an evening on the hilltop deck and a guided forest walk." },
    ],
  },
  {
    slug: "honeymoon-river-and-forest",
    tags: ["honeymoon"],
    name: "Honeymoon river and forest",
    tagline: "A private-pool villa by the river, then the forest, for a longer, unhurried honeymoon.",
    bestFor: "Longer honeymoons",
    segments: [riverside(3), days(2)],
    cover: { image: img.riversidePoolVilla, alt: "Riverside Pool Villa with its private pool above the river" },
    fromPrice: 72000,
    highlights: ["Pool Villa", "Honeymoon Villa", "Tea tasting"],
    includes: [...common, "One candlelight dinner", "Flower bed decoration on arrival"],
    itinerary: [
      { title: "Days 1 to 3: Munnar", text: "A Pool Villa at Blanket Riverside, with tea tasting and a riverside dinner." },
      { title: "Day 4: The drive south", text: "Drive to Thekkady through the cardamom hills." },
      { title: "Days 4 to 5: Thekkady", text: "The Honeymoon Villa at Blanket Days, with its private pool and forest views." },
    ],
  },
];

export const totalNights = (p: JourneyPackage) => p.segments.reduce((n, s) => n + s.nights, 0);

export const packagesByTag = (tag?: PackageTag) => (tag ? journeyPackages.filter((p) => p.tags.includes(tag)) : journeyPackages);
