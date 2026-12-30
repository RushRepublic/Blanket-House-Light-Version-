import type { StaticImageData } from "next/image";
import { img } from "./images";

// Everything a guest reads on the homepage lives here, so copy can change without touching layout.
// Text in [brackets] is still waiting for confirmed content from Blanket.

export const site = {
  name: "Blanket Hotels & Resorts",
  shortName: "Blanket",
  tagline: "For your own peaceful chapter in the Ghats",
  // Set NEXT_PUBLIC_SITE_URL in .env once the domain is final.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.your-domain.com",
  whatsapp: "[WhatsApp number]",
  phone: "[Phone number]",
  email: "[Reservations email]",
  careersEmail: "[Careers email]",
  careersPhone: "[Careers phone number]",
  address: "[Registered office address]",
  directBenefit: "[direct-booking benefit]",
};

export const nav = [
  { label: "Our Resorts", href: "#stays", mega: true },
  { label: "Experiences", href: "#experiences" },
  { label: "Journeys", href: "/best-time-to-visit-kerala" },
  { label: "Offers", href: "/offers" },
  { label: "Destinations", href: "#destinations" },
  { label: "Journal", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

export type Stay = {
  slug: string;
  /** Own resort microsite, once it is built (e.g. /blanket-days). Until then the button goes to the booking section. */
  page?: string;
  name: string;
  short: string;
  location: string;
  landscape: string;
  line: string;
  rooms: string[];
  highlights: string[];
  image: StaticImageData;
  imageAlt: string;
  gallery: { image: StaticImageData; alt: string; caption: string }[];
  mood: string; // background colour for this resort's chapter
  icon: StaticImageData; // carved-badge landscape icon; clicking it jumps to this chapter
  focus?: string; // object-position for the chapter photo; default is centred
};

export const stays: Stay[] = [
  {
    slug: "blanket-days-thekkady",
    page: "/blanket-days",
    name: "Blanket Days Resort & Spa",
    short: "Blanket Days",
    location: "Thekkady",
    landscape: "Forest & wildlife",
    line: "The quiet one, where birds replace your morning alarm.",
    rooms: ["Blanket Nest", "Blanket Pavillion", "Blanket Elettaria", "Blanket Honeymoon Villa"],
    highlights: ["Hilltop deck", "Infinity pool", "Ayurveda", "Herping tours"],
    image: img.stayDaysExteriorDrone,
    imageAlt: "Drone view of Blanket Days Resort & Spa, its cottages and infinity pool set inside dense forest in Thekkady",
    gallery: [
      { image: img.stayDaysNest, alt: "Thatched Blanket Nest tree house rising above the forest canopy", caption: "Blanket Nest" },
      { image: img.daysNestWalkway, alt: "Wooden walkway leading through the trees to a Blanket Nest", caption: "The walk in" },
      { image: img.daysHoneymoonPool, alt: "Guest relaxing in the private pool of the Honeymoon Villa", caption: "Honeymoon Villa" },
    ],
    mood: "#1d3427",
    icon: img.iconLandscapeForest,
    // This drone shot has the resort low in frame — on a tall mobile card, centred cropping
    // pushed it almost entirely below the visible edge, leaving mostly sky.
    focus: "50% 75%",
  },
  {
    slug: "blanket-riverside-munnar",
    page: "/blanket-riverside",
    name: "Blanket Riverside Resort & Spa",
    short: "Blanket Riverside",
    location: "Munnar",
    landscape: "River & valley",
    line: "The serene one, hushed softly by flowing water outside.",
    rooms: ["Riverside Pool Villa", "Riverside Grove Villa", "Garden Cascade Villa"],
    highlights: ["River Babble restaurant", "Riverside deck", "Bamboo rafting", "Tea tasting"],
    image: img.stayRiversideExterior132,
    imageAlt: "Exterior view of Blanket Riverside Resort & Spa on a green hillside above a calm river in Munnar",
    gallery: [
      { image: img.stayRiversideDeck, alt: "Lantern-lit riverside deck at dusk with mist over the valley", caption: "Riverside deck" },
      { image: img.riversidePoolVilla, alt: "Riverside Pool Villa with its private pool above the river", caption: "Pool Villa" },
      { image: img.riversideGroveWindow, alt: "Guest at the window of a Riverside Grove Villa looking over the trees", caption: "Grove Villa" },
    ],
    mood: "#1f3a3a",
    icon: img.iconLandscapeRiver,
  },
  {
    slug: "blanket-hotel-munnar",
    name: "Blanket Hotel & Spa",
    short: "Blanket Munnar",
    location: "Munnar",
    landscape: "Tea hills & waterfall",
    line: "The misty one, where clouds drift right past your window.",
    rooms: ["Blanket Presidential Suite", "Blanket Valley Club", "Blanket Camellia", "Honeymoon Pavilion"],
    highlights: ["Fall View restaurant", "Infinity pool", "Ayurveda", "Waterfall views"],
    page: "/blanket-hotel",
    image: img.stayMunnarEveningView,
    imageAlt: "Evening view of Blanket Hotel & Spa among the tea hills and waterfall in Munnar",
    gallery: [
      { image: img.stayMunnarSuite, alt: "Bath beside a floor-to-ceiling window looking onto the waterfall", caption: "Presidential Suite" },
      { image: img.munnarSuiteBalcony, alt: "Guest on the Presidential Suite balcony above the waterfall", caption: "The balcony" },
      { image: img.munnarFallView, alt: "Fall View restaurant with tables beside the waterfall valley", caption: "Fall View" },
    ],
    mood: "#2a3b3f",
    icon: img.iconLandscapeHills,
  },
];

export type Experience = {
  title: string;
  slug?: string; // only experiences with their own page have one
  text: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    title: "Nature & wildlife",
    slug: "nature-wildlife",
    text: "Get close to wildlife at sunrise, sunset, and the quiet hours in between with naturalists who grew up here.",
    image: img.journalForestBird,
    alt: "Bird perched on a branch in the Thekkady forest",
    focus: "50% 35%", // keep the bird in frame on tall cards
    tags: ["Herping tour", "Nature walk", "Watch tower"],
  },
  {
    title: "Local culture & craft",
    slug: "crafting-local-culture",
    text: "Drape classic kasavu sarees, draw traditional floor art, and share laughs with local artisans during mehendi sessions.",
    image: img.expCultureAttire,
    alt: "Host draping a guest in a traditional Kerala kasavu saree",
    tags: ["Kerala attire", "Kolam", "Mehendi"],
  },
  {
    title: "Food & plantations",
    slug: "plantation",
    text: "Follow a naturalist through pepper and coffee groves before visiting the warm, wood-fired drying chamber.",
    image: img.expFoodSpiceGarden,
    alt: "Chef gathering spices among cardamom plants in the resort garden",
    tags: ["Spice plantation walk", "Tea tasting", "Cooking demonstration"],
  },
  {
    title: "Wellness & slow living",
    slug: "wellness-slow-living",
    text: "Take a proper break with soothing treatments, fresh mountain air, and space to truly unwind.",
    image: img.expWellnessAyurveda,
    alt: "Ayurveda therapist preparing a guest for a treatment with misty hills behind",
    tags: ["Ayurveda", "Yoga", "Picnic"],
  },
  {
    title: "Adventure & play",
    slug: "adventure-play",
    text: "Make great memories outdoors on rope courses, bamboo rafts, horse rides and lawn games.",
    image: img.expAdventureRopeCanopy,
    alt: "Guest on a rope activity through the forest canopy at Blanket Days",
    tags: ["Rope activities", "Archery", "Bamboo rafting", "Cycling", "Horse riding", "Airgun shooting", "Fishing", "Fish feeding", "Camp fire", "Outdoor games", "Board games"],
  },
];

// Original month-by-month copy informed by the destination team's Munnar guide.
// Event dates, flowering windows and access conditions can vary each year.
export const seasons = [
  {
    id: "january",
    name: "Festive highlands",
    months: [1],
    image: img.seasonWinter,
    alt: "Morning mist lifting off the river valley at Blanket Riverside",
    title: "What is Munnar like in January?",
    summary: "Cool mornings and pleasant days make January welcoming for families, couples, and nature lovers. Experience Pongal celebrations, red Mullumurikku (Coral Tree) blossoms, tea plantation walks, and traditional jaggery making in Marayoor.",
    highlights: "Winter light suits Mattupetty Dam, Top Station, Kundala Lake and Devikulam, while Kanthalloor's early apple buds and Marayoor's sugarcane jaggery tradition reveal the working side of the hills.",
    experience: "Begin with first light over the ridges or a guided tea-estate walk, then tour a tea factory from leaf to cup. Pongal celebrations in mid-January bring estate communities together, alongside the Munnar Winter Carnival and occasional marathon or cycling events.",
  },
  {
    id: "february",
    name: "Scenic drives",
    months: [2],
    image: img.landHills,
    alt: "Clear winter light over the tea hills of Munnar",
    title: "Why visit Munnar in February?",
    summary: "Clear skies and cool weather make February ideal for trekking, cycling, and village visits. African Tulip, Silver Oak, and early Jacaranda blooms brighten the hills alongside Kanthalloor's orchards and Vattavada's farms.",
    highlights: "Chokramudi, Gap Road and the villages of Vattavada and Kanthalloor are rewarding detours, with terraced vegetable farms and flowering apple orchards opening up the high-range side of the month.",
    experience: "Plan a guided ridge trek, a cycling route or an early birdwatching walk, and look out for the season's first lavender-blue Jacaranda and fiery African tulip blooms. Temple festivals around Maha Shivaratri and Thaipusam, and the long-running Tata Finlay Shield football tournament, can add to the month.",
  },
  {
    id: "march",
    name: "Spring shift",
    months: [3],
    image: img.introCoffeeBlossom,
    alt: "Seasonal blossom opening in the high ranges",
    title: "What makes March special in Munnar?",
    summary: "March pairs pleasant mornings with warmer days across Munnar's hills. Guided treks, scenic cycling routes, tea factory tours, and blooming Jacaranda trees make it a lively month for travellers.",
    highlights: "Chokramudi, Meesapulimala and Lockhart Gap are rewarding for scenery when the season's Jacaranda trees reach their peak, while the Tea Museum gives useful context to the estates around Blossom Park.",
    experience: "Choose a guided ridge trek, a cycling route or a dawn photography outing while trails stay dry. Holi gatherings, the Tata Finlay Shield and, depending on the calendar, Panguni Uthiram can add colour to plantation settlements.",
  },
  {
    id: "april",
    name: "Summer escape",
    months: [4],
    image: img.seasonSummer,
    alt: "Green hills in the warm light of early summer",
    title: "Why travel to Munnar in April?",
    summary: "Munnar stays cooler than much of Kerala in April due to its elevation, despite warm afternoons and light showers. Relax into a joyful trip filled with spice tours, festivities, and blossoms of Kanikonna and Gulmohar.",
    highlights: "Eravikulam National Park usually reopens after its calving closure, pairing well with Mattupetty Dam, Kundala Lake and the Tea Museum, while cardamom and pepper plantations open for guided exploration.",
    experience: "Enjoy guided tea-estate walks, scenic hill drives and spice-plantation visits, with a light rain layer close at hand for brief afternoon showers. Vishu, Tamil Puthandu and Easter services at CSI Christ Church and Mount Carmel Basilica bring meaningful cultural moments.",
  },
  {
    id: "may",
    name: "Garden season",
    months: [5],
    image: img.mOutdoorGames,
    alt: "Guests enjoying the fresh highland air in Munnar",
    title: "What can you experience in Munnar in May?",
    summary: "Cooler hill air draws tourists to Munnar in May. Expect the annual Munnar Flower Show, bright Gulmohar blooms, tea-estate walks, and occasional pre-monsoon showers refreshing the green landscape.",
    highlights: "The Government Botanical Garden and Blossom Park are at their best during the annual Munnar Flower Show, alongside Mattupetty, Top Station and the Tea Museum.",
    experience: "Pair the flower show and curated gardens with a tea-factory tour and tasting, a family farm outing or an early-season waterfall chase. Outdoor plans are best kept flexible as pre-monsoon showers become more likely later in the month.",
  },
  {
    id: "june",
    name: "Waterfall season",
    months: [6],
    image: img.landRiver,
    alt: "A forest river running full as the monsoon begins",
    title: "How is Munnar in June?",
    summary: "Heavy showers, cloud-covered hills, and deeper greenery can be seen throughout June in Munnar. The weather suits indoor relaxation, Ayurvedic treatments, waterfall photography from safe viewpoints, and monsoon plantation scenes.",
    highlights: "Attukad, Lakkam, Nyayamakad and Pullumala run full after the southwest monsoon arrives, best seen from safe, designated viewpoints as water levels can surge quickly.",
    experience: "Slow down for Ayurvedic wellness, guided monsoon walks and night herping with a trained naturalist when conditions allow. With no fixed festival calendar, the monsoon itself sets the mood, best paired with indoor relaxation overlooking misty hills.",
  },
  {
    id: "july",
    name: "Deep monsoon",
    months: [7],
    image: img.mPoolRain,
    alt: "Rain falling over the pool during Munnar's deep monsoon",
    title: "What happens in Munnar during the month of July?",
    summary: "One of Munnar's wettest months, July welcomes the Karkidakam wellness season. The monsoon also reveals rare flora throughout Munnar, including cobra lilies, tree ferns, wild orchids, and colourful balsams.",
    highlights: "Pallivasal's tea gardens and the waterfall landscape around Attukad and Pullumala are at their most atmospheric, alongside the orchards of Kanthalloor and the heritage sites of Marayoor.",
    experience: "July aligns with the Karkidakam wellness season, a natural time for Ayurvedic therapies and slow monsoon living. Guided herping and weather-permitting nature walks can reveal cobra lilies, wild orchids and the forest's smaller life.",
  },
  {
    id: "august",
    name: "Harvest cheer",
    months: [8],
    image: img.mDeckMist,
    alt: "A forest deck wrapped in monsoon mist",
    title: "Why is August a good time to visit Munnar?",
    summary: "Sun, rain, and mist grace Munnar's green hills in August. Celebrate Onam with Pookalams and Onasadya. Outside the festivities, enjoy birdwatching, guided herping, farm visits, and mountain scenery across Mattupetty, Kundala and Top Station.",
    highlights: "Mattupetty, Kundala, Vattavada and Kanthalloor combine lakes, farms and orchard landscapes, with Neelakurinji appearing on select high slopes only in an officially announced flowering year.",
    experience: "Join local Onam festivities, tour a fruit orchard or vegetable farm, or set out early for birdwatching and guided herping. Independence Day and, in flowering years, official Neelakurinji viewpoints add to the month.",
  },
  {
    id: "september",
    name: "Post-rain lush",
    months: [9],
    image: img.journalMonsoonGarden,
    alt: "Munnar's gardens and forests glowing green after the rains",
    title: "What is Munnar like in September?",
    summary: "As monsoon rains ease in September, Munnar's hills stay vivid green while skies brighten. Explore flowing waterfalls, cardamom harvesting, farm visits in Kanthalloor and Vattavada, and clearer mountain views.",
    highlights: "Eravikulam National Park, Top Station and Chokramudi reopen to clearer skies as the monsoon eases, with Kanthalloor, Marayoor and Vattavada adding farms, orchards and heritage sites to the trip.",
    experience: "Set out for ridge trekking as trails reopen, chase full-flowing waterfalls, or tour a cardamom and spice plantation. When Onam falls in September, and in official Neelakurinji years, the month gains an extra layer of local celebration.",
  },
  {
    id: "october",
    name: "Lamplit hills",
    months: [10],
    image: img.landForest,
    alt: "Forest canopy washed clean as the monsoon eases",
    title: "What is Munnar like in October?",
    summary: "Navaratri lamps, Vijayadashami rituals, and Diwali fireworks can brighten Munnar during October. Crisp mornings and pleasant days complement scenic drives to Mattupetty, Top Station, and Lockhart Gap.",
    highlights: "Eravikulam National Park, Lockhart Gap and Top Station pair well with the heritage of Marayoor and the historic CSI Christ Church, as the tea slopes hold onto their deep post-monsoon green.",
    experience: "Guided tea-estate walks and autumn-flush tastings suit the season well, alongside permitted treks when trail grip allows. Navaratri, Vijayadashami and, depending on the calendar, Diwali bring lamps, rituals and community celebrations to the estate villages.",
  },
  {
    id: "november",
    name: "Birdwatcher's dream",
    months: [11],
    image: img.journeyTeaValley,
    alt: "Tea valley under clearing early-winter skies",
    title: "Why is November ideal for nature lovers?",
    summary: "In November, early winter brings cool mornings, clear mountain views, and migratory birds to Munnar. Beyond spotting Indian Blue Robins, Grey Wagtails, and Indian Pittas, visitors can also discover golden-yellow rattlepod wildflowers and take part in seasonal festivals.",
    highlights: "Top Station, Mattupetty, Kundala and the Pallivasal and Adimali spice plantations show the hills in clear early-winter light, with migratory birds adding to the season's appeal.",
    experience: "Set out early with a naturalist for birdwatching, or spend the day on a tea-estate stroll or a spice-plantation tour. Thrikarthika Mahotsavam and Karthika Deepam can bring lamps and celebrations to local temples through the month.",
  },
  {
    id: "december",
    name: "Holiday spirit",
    months: [12],
    image: img.stayMunnarClouds,
    alt: "A Munnar resort emerging through low winter cloud",
    title: "What makes December magical in Munnar?",
    summary: "December brings cold mornings, winter mist, and traditional village festivals with Mulaipari processions, folk songs, and temple music. You can also enjoy Christmas cheer, red poinsettias, and high-altitude views.",
    highlights: "Top Station, Devikulam, Mattupetty and Kundala show the hills in winter light, while CSI Christ Church and Mount Carmel Basilica become especially atmospheric around Christmas.",
    experience: "Plan a winter sunrise or tea-garden walk, then join Christmas carols, a village temple festival or a Mulaipari procession. Christmas, New Year and local temple festivals make advance booking worthwhile.",
  },
];

export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const monthFaqs = [
  [
    { question: "Does Munnar get frost in January?", answer: "Yes, occasionally on very cold mornings in higher areas like Mattupetty, Devikulam and Kannimala." },
    { question: "Is January a good month for a honeymoon?", answer: "It's one of the best. Cold mornings, drifting mist, bright skies and cosy stays make it a popular month for couples." },
    { question: "Can visitors experience Pongal?", answer: "Yes. Tamil communities in the tea estates celebrate around mid-January, though gatherings vary by village." },
    { question: "Which tea estates can you visit?", answer: "Most are private, though Lockhart and Letchmi Tea Estates allow ticketed entry. Blanket Hotel & Spa opens a more personal side of the hills with direct Pallivasal Tea Estate access and guided tea-garden and village walks beyond the tourist circuit." },
  ],
  [
    { question: "Is February a good time to visit Munnar?", answer: "Absolutely. Sunny days, clear mountain views and cool evenings make it one of the most effortless months for sightseeing, outdoor trails and village trips." },
    { question: "Can you see Jacaranda flowers in February?", answer: "The earliest lavender-blue blooms usually start appearing toward late February, though peak flowering shifts slightly with each year's weather." },
    { question: "Is Eravikulam National Park open in February?", answer: "Often not. The park typically closes around February and March to protect Nilgiri tahr during their calving season, so check official park notices before locking in your dates." },
  ],
  [
    { question: "Can you go trekking in Munnar in March?", answer: "Yes. Dry, clear days make March a strong window for trekking, though access depends on weather, trail rules and local permissions, so always go with an authorised guide." },
    { question: "Are Jacaranda trees in bloom during March?", answer: "Yes. March is typically the main flowering window for Jacarandas in parts of Munnar, though exact timing and bloom density shift slightly each year." },
    { question: "Is Eravikulam National Park open in March?", answer: "Usually not. The park typically stays closed through March for the Nilgiri tahr calving season, so check official reopening dates before planning a visit." },
  ],
  [
    { question: "Is Munnar actually cooler than the rest of Kerala in April?", answer: "Generally, yes. Its high elevation keeps temperatures noticeably lower than the lowlands, though afternoons can get warm while mornings and evenings stay pleasant." },
    { question: "Can you visit Eravikulam National Park in April?", answer: "Usually yes. The park typically reopens after its seasonal calving closure, though the exact date is set by the Forest Department each year, so check before locking in your itinerary." },
    { question: "Are flowers blooming in Munnar during April?", answer: "Yes. Kanikonna and Gulmohar bring bright bursts of yellow and red across the region, alongside Easter lilies and lingering garden blooms." },
  ],
  [
    { question: "Is Munnar a good summer holiday destination in May?", answer: "Absolutely. Its high elevation keeps temperatures noticeably cooler than the rest of Kerala, making it an easy summer escape for families, garden visits and tea-estate walks." },
    { question: "Can you attend the Munnar Flower Show in May?", answer: "Usually in the first half of May, though exact dates and programmes shift each year, so check the official DTPC announcement before finalising your itinerary." },
    { question: "Does it rain in Munnar during May?", answer: "You can expect occasional pre-monsoon showers, especially toward the end of the month, before the main southwest monsoon arrives in June." },
  ],
  [
    { question: "Which waterfalls can you visit in Munnar during the monsoon?", answer: "Attukad, Lakkam, Nyayamakad, Pullumala, Viripara, Valara and Cheeyappara are among the main waterfalls across the wider region. Heavy rain can close access quickly, so verify local road and safety conditions." },
    { question: "Is June a good time to visit Munnar?", answer: "Yes, if you enjoy rain, dramatic waterfalls, mist and quiet luxury stays without peak-season crowds. Just build flexibility into your itinerary, as heavy downpours can limit outdoor sightseeing." },
    { question: "Can you go trekking in Munnar in June?", answer: "It depends entirely on rainfall and trail conditions, as several routes close during heavy spells. Always confirm with authorised local operators before planning any trek." },
  ],
  [
    { question: "Is Munnar worth visiting during heavy rain in July?", answer: "Of course, if you want lush monsoon scenery, Ayurvedic wellness and total calm without crowds. Just keep your schedule flexible and verify local road conditions." },
    { question: "Can you experience Ayurveda in Munnar in July?", answer: "Absolutely. July aligns with the traditional Karkidakam wellness season, when several resorts and wellness centres offer curated Ayurvedic treatments and seasonal diets." },
    { question: "Can you see orchids and wildflowers in July?", answer: "Yes. Steady monsoon moisture brings out wild orchids, balsams, cobra lilies and tree ferns, though exact blooming times vary slightly each year." },
  ],
  [
    { question: "Can you see Neelakurinji in Munnar in August?", answer: "Only during an officially confirmed flowering year, as the plant follows an approximately 12-year mass-flowering cycle." },
    { question: "Is August a good time to visit Munnar?", answer: "Yes, especially if you want vivid green hills, flowing waterfalls and Onam festivities. Keep daily plans flexible around passing showers and trail conditions." },
    { question: "Can you experience Onam celebrations in Munnar?", answer: "Yes. Depending on the Malayalam calendar, Onam falls in August or September, bringing Pookalams, Onasadya feasts and cultural programmes across local communities and stays." },
  ],
  [
    { question: "Is September a good time for sightseeing in Munnar?", answer: "Absolutely. Post-monsoon greenery is at its richest, waterfalls are still flowing well, and skies are steadily clearing, though keep slight flexibility in case an occasional shower passes through." },
    { question: "Can you see Neelakurinji in September?", answer: "Only during an official flowering year. Because bloom timing and public access vary by location, confirm Forest Department announcements before your visit." },
    { question: "Are trekking routes open in September?", answer: "Several routes begin reopening as rainfall eases, though trail conditions vary, so it's best to check with authorised local operators as you plan." },
  ],
  [
    { question: "What is the weather like in Munnar in October?", answer: "You can anticipate cool mornings, mild and pleasant afternoons, and lush post-monsoon greenery. Occasional northeast showers pass through, but there are plenty of dry stretches for sightseeing." },
    { question: "Is October a good time for trekking in Munnar?", answer: "Yes, whenever rainfall eases and trails stay firm. Verify route access locally and always trek with an authorised guide." },
    { question: "Can you experience Diwali in Munnar in October?", answer: "Yes, depending on the lunar calendar, Diwali falls in either October or November. Munnar offers a cosy hill-station celebration with glowing oil lamps, crisp night air and festive fireworks echoing from the surrounding tea-estate villages." },
  ],
  [
    { question: "Can you go birdwatching in Munnar in November?", answer: "Yes, November is prime time. Cooler mornings and incoming winter migrants make exploring forests, riverbanks and grasslands with a naturalist especially rewarding." },
    { question: "What flowers can you see in Munnar in November?", answer: "Look out for yellow Kilukiluppa (rattlepod) blooms along the Top Station stretch, wild sunflowers and early red poinsettias near tea gardens, depending on local weather." },
    { question: "Are temple festivals celebrated in November?", answer: "Yes. Thrikarthika falls in November or December based on the Malayalam calendar. You can confirm exact dates with local temples like Sri Subrahmanya Swamy Temple." },
  ],
  [
    { question: "Does it snow in Munnar in December?", answer: "No, Munnar does not get snowfall. Early-morning frost can dust higher-elevation pockets during particularly cold spells, depending on each year's weather." },
    { question: "Can you experience traditional temple festivals in Munnar in December?", answer: "Yes. Several village and estate-community temples, including shrines around Attukad and Pallivasal, host annual festivals in December. Look up exact dates and schedules with local temple committees before visiting." },
    { question: "Is December a good time for a family holiday in Munnar?", answer: "Yes, easily a favourite season. Crisp winter days, Christmas festivities and lively local culture make it hugely popular, so book stays and transport well ahead of the holiday rush." },
  ],
];

export const monthGuideDetails = [
  {
    weather: "Usually 10–23°C, with chilly dawns and evenings and pleasant, sunny days. Frost can settle on higher ground such as Mattupetty, Devikulam, Chenduvarai and Kannimala on sharper cold mornings.",
    nature: ["Fiery red Mullumurikku (coral tree) flowers", "White blossoms on unpruned tea bushes", "Pink cherry-like trees tucked inside the estates", "Early apple buds in Kanthalloor", "Sunbirds and parakeets around the morning blooms"],
    culture: ["Pongal: a four-day festival in Tamil estate communities around mid-January", "Munnar Winter Carnival, plus occasional marathon and cycling challenges", "Temple visits and small community gatherings"],
    produce: ["Tea plucking continues at a gentler winter pace", "Late cardamom harvests in select high-range pockets", "Handcrafted sugarcane jaggery in Marayoor", "Early orchard activity in Kanthalloor"],
    places: ["Mattupetty Dam", "Top Station", "Kundala Lake", "Echo Point", "Devikulam", "Kannimala", "Kanthalloor", "Marayoor"],
    activities: ["Watching first light break over the ridges", "Walking quiet tea-estate and village trails", "Touring a tea factory, leaf to cup", "Early-morning birdwatching", "Exploring Kanthalloor's farms and Marayoor's heritage sites", "Joining local Pongal celebrations", "Trekking permitted nature routes"],
    planning: "Pack a warm jacket or sweater with an extra layer for high viewpoints, light breathable clothes for sunny afternoons, comfortable walking shoes, sunglasses, sunscreen, a cap and a camera for sunrise.",
    bestFor: "Couples, families, photographers, birdwatchers and anyone craving cool trails.",
  },
  {
    weather: "Usually 14–25°C, with cool dawns and evenings and sunny, comfortable afternoons.",
    nature: ["Early lavender-blue Jacaranda blossom in selected locations", "Fiery orange African tulip (Spathodea)", "Silver oak flowers above the tea bushes", "Apple orchards in blossom around Kanthalloor"],
    culture: ["Maha Shivaratri and Thaipusam temple prayers and processions", "The Tata Finlay Shield football tournament, a tea-estate tradition dating to 1941", "Occasional Munnar Marathon and Cycling Challenge", "Temple visits across estate communities"],
    produce: ["Steady winter tea plucking across the estates", "Final rounds of the main cardamom harvest", "Terraced vegetable farms open for visits in Vattavada", "Flowering apple orchards in Kanthalloor"],
    places: ["Chokramudi", "Gap Road", "Vattavada", "Kanthalloor", "Mattupetty and Kundala", "Pallivasal and Chinnakanal", "Marayoor"],
    activities: ["Guided nature walks and ridge treks", "Cycling along clear mountain roads", "Tea-estate walks and tasting sessions", "Early-morning birdwatching", "Farm visits in Vattavada and orchard walks in Kanthalloor", "Photographing early Jacaranda and tulip blooms", "Visiting local temples or catching a Tata Finlay Shield match"],
    planning: "Carry a light jacket for cool mornings and evenings, breathable clothing for sunny daytime hours, sturdy walking shoes, sunglasses, sunscreen, a cap and binoculars for the canopy.",
    bestFor: "Couples, families, trekkers, cyclists, birdwatchers and flower chasers.",
  },
  {
    weather: "Usually 15–26°C, with pleasant mornings and warmer, sunny afternoons.",
    nature: ["Jacaranda trees reaching peak bloom", "Oak flowers glowing above the green tea slopes", "Seasonal wildflowers across the hills"],
    culture: ["Holi gatherings in pockets across town", "The Tata Finlay Shield, Munnar's iconic tea-estate football tournament", "Panguni Uthiram temple celebrations, falling in March or April", "Temple visits and walks through historic tea-estate settlements"],
    produce: ["Tender new tea shoots across the slopes", "Regular plucking continues, with factories busy processing fresh leaf", "Growers prepping nurseries for the upcoming cycle", "The main sugarcane jaggery season winding down"],
    places: ["Chokramudi", "Meesapulimala", "Top Station", "Lockhart Gap", "Mattupetty", "Blossom Park", "Tea Museum"],
    activities: ["Guided ridge treks and mountain walks", "Cycling along scenic, sun-dappled roads", "Sunrise, flower and birdwatching photography", "Tea-factory tours and fresh spring tastings", "Exploring plantation settlements and nearby villages", "Catching a Tata Finlay Shield match"],
    planning: "Pack sturdy walking or trekking shoes, light breathable clothes for warmer days, a light jacket for crisp mornings, sunscreen, sunglasses and a cap, plus route-specific gear for high trails.",
    bestFor: "Trekkers, cyclists, photographers, families and couples avoiding peak crowds.",
  },
  {
    weather: "Usually 17–26°C, with warm, sunny afternoons and comfortable mornings and evenings. Occasional light afternoon showers can pass through.",
    nature: ["Kanikonna (golden shower) lighting up the hills around Vishu", "Gulmohar red blossom in lower elevation pockets", "Easter lilies brightening local gardens", "Late Jacarandas and garden blooms in select spots"],
    culture: ["Vishu, marked by morning Vishukkani arrangements and Vishukkaineettam gifts", "Tamil Puthandu celebrations across estate communities", "Easter services at CSI Christ Church and Mount Carmel Basilica", "Panguni Uthiram temple festivals, falling in March or April", "Eravikulam National Park typically reopening after its calving closure"],
    produce: ["Plucking stays active across the hills", "Cardamom and pepper plantations open for guided exploration", "Estate teams pruning and preparing shade trees ahead of the rains", "Nutmeg picking, with fresh mangoes and jackfruit arriving from nearby regions"],
    places: ["Eravikulam National Park", "Mattupetty Dam", "Kundala Lake", "Tea Museum", "CSI Christ Church"],
    activities: ["Guided tea-estate walks and tea-factory tours", "Scenic hill drives and sightseeing", "Nature walks and early-morning birdwatching", "Visiting historic churches and festive temples", "Walking through cardamom and pepper spice plantations"],
    planning: "Pack light, breathable clothes, comfortable walking shoes, sunscreen, sunglasses and a sun hat, plus a compact umbrella or light rain jacket for surprise afternoon showers.",
    bestFor: "Families on summer break, couples, culture seekers and nature lovers.",
  },
  {
    weather: "Usually 18–26°C, with warm afternoons and pleasant, breezy mornings. Pre-monsoon showers become more likely toward the end of the month.",
    nature: ["Gulmohar canopies along lower stretches and estate roads", "Roses, dahlias and marigolds filling Blossom Park and local gardens", "Wild ground orchids appearing in damp pockets"],
    culture: ["The Munnar Flower Show, typically held in early May", "Tea and Tourism Festival tastings, food stalls and cultural showcases when scheduled", "Mount Carmel Basilica's annual parish celebrations", "Guided tea-factory tours and fresh leaf tastings during peak summer travel"],
    produce: ["Regular plucking and factory processing in full swing", "Farmers and estate crews clearing drains and tending shade trees before the June rains", "Nutmeg picking wrapping up for the season", "Cardamom plants moving through active growth and harvesting stages"],
    places: ["Government Botanical Garden", "Blossom Park", "Mattupetty", "Top Station", "Tea Museum", "Kanthalloor"],
    activities: ["Catching the annual Munnar Flower Show and exploring curated gardens", "Guided walks through green tea plantations and local farms", "Touring a tea factory for leaf-to-cup demonstrations and tastings", "Chasing early-season waterfalls", "Cycling and scenic ridge drives"],
    planning: "Pack light cotton clothes for warm sightseeing, a light jacket for cool mornings and evenings, comfortable grippy walking shoes, sunscreen, sunglasses, a sun cap and a light rain jacket or umbrella for late-May showers.",
    bestFor: "Families on summer break, couples, flower enthusiasts and outdoor explorers.",
  },
  {
    weather: "Usually 17–21°C, cool, misty and consistently wet as the southwest monsoon rolls across the Western Ghats.",
    nature: ["Wild balsams (Impatiens) brightening wet forest paths and rocky outcrops", "Moist-forest orchids, ferns and thick mosses across the shola canopy", "Frogs, amphibians and reptiles emerging after dark"],
    culture: ["No fixed major festivals, the monsoon itself sets the mood", "Ayurvedic and wellness retreats at their peak season", "Guided monsoon walks and herping, weather permitting", "Plantation and village life adapting to the rains"],
    produce: ["Monsoon showers fuel new plantings of cardamom and pepper vines", "Tea gardens focused on regular monsoon maintenance amid lush new growth", "Farmers in Vattavada, Koviloor and Yellapetty planting potatoes, beans, carrots and cool-weather vegetables"],
    places: ["Attukad Waterfalls", "Lakkam Waterfalls", "Nyayamakad Waterfalls", "Pullumala Waterfalls", "Muthirapuzha River", "Viripara Waterfalls", "Valara and Cheeyappara Waterfalls"],
    activities: ["Waterfall photography from safe, designated viewpoints", "Night or dusk herping walks with a trained naturalist", "Traditional Ayurvedic spa and wellness treatments", "Guided monsoon nature walks and tea-estate experiences", "Scenic drives along clear stretches", "Indoor relaxation overlooking misty hills"],
    planning: "Pack a sturdy raincoat or waterproof jacket, shoes with strong wet-weather grip, extra clothes and quick-dry socks, waterproof pouches for phones and cameras, insect repellent and a small towel. Water levels surge quickly during heavy downpours, so stick to designated viewpoints.",
    bestFor: "Couples seeking quiet stays, nature lovers, herping enthusiasts and relaxed family retreats.",
  },
  {
    weather: "Usually 16–20°C, cool, damp and heavily misted. July is often among Munnar's wettest months, with frequent, sometimes heavy downpours.",
    nature: ["Cobra lilies (Arisaema species) in sheltered, damp woodland pockets", "Wild orchids and vibrant balsams along wet forest margins", "Ancient tree ferns, ferns and thick mosses carpeting the rain-soaked canopy", "Frogs and small forest creatures thriving in the wet"],
    culture: ["Karkidakam, the Malayalam monsoon month dedicated to bodily reset, with Ayurvedic therapies and Karkidaka Kanji", "Slow monsoon living and seasonal wellness rituals", "Weather-permitting naturalist-led walks and scenic drives during clear breaks"],
    produce: ["Apples and plums starting to come off the trees in Kanthalloor through July and August", "Continuous rains accelerating leaf growth", "First harvests kicking off in select pockets", "Seasonal cultivation across upper-elevation farms"],
    places: ["Muthirapuzha River", "Attukad Waterfalls", "Pullumala Waterfalls", "Pallivasal Tea Gardens", "Kanthalloor", "Marayoor"],
    activities: ["Traditional Karkidakam Ayurvedic therapies and wellness programmes", "Guided herping walks with trained naturalists", "Weather-permitting nature walks and forest birdwatching", "Photographing tea slopes, waterfalls and rare monsoon blooms", "Scenic monsoon drives", "Indoor relaxation while rain sweeps the hills"],
    planning: "Pack a sturdy waterproof jacket or raincoat with a compact umbrella, grippy wet-weather footwear, a warm layer for chilly mornings, extra clothes and quick-dry socks, waterproof covers for electronics and insect repellent.",
    bestFor: "Wellness seekers, couples craving solitude, nature lovers and relaxed family stays.",
  },
  {
    weather: "Usually 16–21°C, with cool, misty mornings mixed with sunny spells and passing showers.",
    nature: ["A once-in-12-years phenomenon carpeting select high-altitude slopes in Neelakurinji (Strobilanthes kunthiana)", "Wild orchids, colourful Impatiens balsams and lush forest ferns along damp trails"],
    culture: ["Onam, Kerala's grand harvest celebration with Pookalam, Onasadya feasts, traditional games and folk performances", "Independence Day flag-hoisting ceremonies and community gatherings", "Farm tours in Vattavada and Kanthalloor, and official Neelakurinji viewing trails in flowering years"],
    produce: ["Harvests of apples, peaches, passion fruit and other temperate produce", "Cool-weather crops including potatoes, beans and seasonal vegetables", "Guided farm walks showing how sustained monsoon moisture shapes mountain cultivation"],
    places: ["Mattupetty", "Kundala", "Top Station", "Vattavada", "Kanthalloor", "Chokramudi", "Korandakkad"],
    activities: ["Joining local Onam festivities", "Touring high-range fruit orchards and terraced vegetable farms", "Early-morning birdwatching and naturalist-led herping walks", "Guided nature walks and landscape photography", "Visiting designated Neelakurinji viewpoints during official blooming years"],
    planning: "Pack light, breathable clothes with a light jacket for chilly mornings, a waterproof raincoat or compact umbrella, grippy walking shoes, sunscreen, a sun cap and rain protection for phones and cameras.",
    bestFor: "Families chasing festive culture, couples wanting lush scenery, nature lovers and cautious trekkers.",
  },
  {
    weather: "Usually 16–22°C, with crisp mornings and evenings and increasingly clear, pleasant days as the heavy monsoon clouds pull back.",
    nature: ["Neelakurinji flowering in select high grasslands", "Dense green forest canopies dotted with high-altitude wildflowers and roadside blooms", "Lively bird activity"],
    culture: ["Onam, when falling in September, with Pookalam, Onasadya feasts and village cultural events", "World Tourism Day (September 27), with local heritage walks and responsible-tourism initiatives", "Special Kurinji programmes during official Neelakurinji blooming seasons", "Easier conditions returning for scenic drives, guided trails and reopening ridge treks"],
    produce: ["Harvest rounds underway across spice estates", "Estate teams planting new tea saplings into moisture-rich soil", "Seasonal orchard picking, including oranges and strawberries in suitable pockets", "Tables piled high with newly harvested spices and high-range vegetables"],
    places: ["Eravikulam National Park", "Top Station", "Chokramudi", "Mattupetty", "Kanthalloor", "Marayoor", "Mankulam", "Vattavada"],
    activities: ["Ridge trekking as trails dry out and reopen", "Guided nature walks, early-morning birdwatching and post-rain photography", "Chasing full-flowing waterfalls", "Touring cardamom and spice plantations", "Visiting fruit orchards in Kanthalloor, vegetable farms in Vattavada and heritage sites in Marayoor", "Viewing Neelakurinji slopes during officially announced flowering years"],
    planning: "Pack sturdy walking or trekking shoes with reliable grip, breathable daytime layers and a light jacket for cool mornings, a compact umbrella or rain jacket for lingering showers, sunscreen, sunglasses, a sun cap, plus binoculars and a camera.",
    bestFor: "Trekkers returning to the trails, photographers, families, couples and farm-to-table explorers.",
  },
  {
    weather: "Usually 15–23°C, with crisp mornings and evenings and pleasant, comfortable afternoons. Occasional northeast-monsoon showers leave plenty of clear windows for sightseeing.",
    nature: ["Golden Mexican sunflower (Tithonia diversifolia) spilling across open hillsides", "Seasonal wildflowers through lush green tea slopes and forest margins", "High-altitude meadows transitioning out of their wet monsoon phase"],
    culture: ["Navaratri and Vijayadashami, nine nights of temple prayers, music and ritual", "Vidyarambham ceremonies initiating young children into learning", "Diwali, falling in October or November, with oil lamps, fireworks and family feasts in Tamil estate communities", "Quiet visits to hillside shrines and lively estate-village gatherings"],
    produce: ["Steady plucking and processing of flush tea", "Harvest rounds continuing in active spice-growing pockets", "Early black pepper harvesting getting underway in lower-elevation stretches", "Local stalls stocked with newly cured spices and seasonal produce"],
    places: ["Eravikulam National Park", "Mattupetty", "Top Station", "Lockhart Gap", "CSI Christ Church", "Marayoor", "Tea Museum"],
    activities: ["Guided tea-estate walks and autumn-flush tastings", "Nature trails and early-morning birdwatching", "Exploring historic churches and festive local temples", "Trekking along permitted routes when weather and trail grip allow", "Touring cardamom and pepper plantations", "Scenic ridge drives and photographing roadside wildflowers"],
    planning: "Pack breathable daytime layers with a light jacket for cool mornings and evenings, comfortable sturdy walking shoes, a compact umbrella or rain jacket for passing northeast showers, plus sunscreen and sunglasses.",
    bestFor: "Families, couples, culture and history buffs, and trekkers.",
  },
  {
    weather: "Usually 13–22°C, with chilly dawns and evenings and clear, comfortable days as the northeast rains retreat.",
    nature: ["Kilukiluppa (rattlepod) lining stretches of the Munnar to Top Station route", "Bright seasonal flowers across roadsides and estate borders", "Migratory visitors including Indian blue robins, Indian pittas, grey wagtails, brown shrikes and greenish warblers, alongside resident species"],
    culture: ["Thrikarthika Mahotsavam and Karthika Deepam, celebrated in the Malayalam month of Vrischikam with processions, music and cultural performances", "Sri Subrahmanya Swamy Temple offering a close look at Tamil plantation traditions", "Ideal conditions returning for ridge walks, scenic drives and cultural exploration"],
    produce: ["Picking rounds continuing across active spice zones, with farmers sowing new cardamom seeds", "Pepper and coffee harvesting picking up around Pallivasal and Adimali", "Stalls brimming with freshly cured spices and seasonal mountain produce"],
    places: ["Eravikulam National Park", "Top Station", "Mattupetty", "Kundala", "Chinnakanal", "CSI Christ Church", "Sri Subrahmanya Swamy Temple", "Pallivasal and Adimali spice plantations"],
    activities: ["Guided early-morning birdwatching walks", "Tea-estate strolls and landscape photography", "Trekking permitted mountain routes as trails dry out", "Experiencing temple festivities and local cultural programmes", "Touring cardamom, pepper and coffee plantations", "Scenic hill drives across high viewpoints"],
    planning: "Pack a warm jacket or thick sweater for chilly mornings and evenings, light breathable clothes for sunny daytime hours, comfortable walking shoes with good grip, binoculars, a camera with spare batteries, sunscreen and a reusable water bottle.",
    bestFor: "Birdwatchers, photographers, families, couples and early-winter trekkers.",
  },
  {
    weather: "Usually 10–21°C, with chilly dawns and evenings and bright, pleasant afternoons. Higher ridges can dip below freezing on sharp cold snaps, while Munnar town stays comparatively milder.",
    nature: ["Red poinsettias (Christmas flowers) lighting up church courtyards and landscaped paths", "Bare Jacaranda canopies resting through winter before their next spring bloom"],
    culture: ["Christmas and New Year, with carols, midnight services and festive lights across CSI Christ Church, Mount Carmel Basilica and estate settlements", "Village temple festivals at shrines such as Karuppusami and Mariatha Kovil, with traditional music, Karakattam folk dances and fire-walking rituals", "Mulaipari processions, an agrarian Tamil tradition where women grow sacred grains and carry them to goddess temples", "The Mandala-Makaravilakku season carrying devotional energy across local Ayyappa shrines"],
    produce: ["Active picking and curing continuing across spice-growing stretches", "Nutmeg harvest season kicking off in December and carrying into the new year", "Slower leaf growth in colder high-altitude pockets", "Fresh garlic and cool-weather vegetables arriving from Vattavada farms"],
    places: ["Top Station", "Mattupetty", "Kundala", "Devikulam", "Tea Museum", "CSI Christ Church", "Mount Carmel Basilica", "Attukad", "Pallivasal", "Kanthalloor"],
    activities: ["Joining Christmas carol services, church visits and New Year resort celebrations", "Stepping into traditional village temple festivals and folk processions", "Early-morning tea-garden walks, birdwatching and frost-light photography", "Guided ridge treks when trail conditions are clear and safe", "Touring spice estates and visiting winter farms in Vattavada and Kanthalloor", "Scenic winter drives across high viewpoints"],
    planning: "Pack warm jackets and thick sweaters for chilly mornings and nights, an extra thermal or fleece layer for high-altitude viewpoints, light breathable clothes for sunny daytime sightseeing, comfortable grippy walking shoes, sunscreen, sunglasses and a reusable water bottle.",
    bestFor: "Families on holiday break, honeymooners, culture seekers and winter-weather travellers.",
  },
];

// One photo per month (index 0 = Jan) for the season guide's background, so every tab shows a
// different image even where several months share the same season's written copy.
export const monthImages: { image: typeof img.seasonWinter; alt: string }[] = [
  { image: img.seasonWinter, alt: "Morning mist lifting off the river valley at Blanket Riverside" },
  { image: img.landHills, alt: "Clear winter light over the tea hills of Munnar" },
  { image: img.introCoffeeBlossom, alt: "Coffee blossom opening on the plantation in early spring" },
  { image: img.seasonSummer, alt: "Family picnic on a green hilltop overlooking the Thekkady valley" },
  { image: img.mOutdoorGames, alt: "Guests playing outdoor games on the lawn in the warm evening light" },
  { image: img.landRiver, alt: "The river running full through the forest as the monsoon begins" },
  { image: img.mPoolRain, alt: "Rain falling over the pool during the Kerala monsoon" },
  { image: img.mDeckMist, alt: "Deck wrapped in monsoon mist over the forest canopy" },
  { image: img.journalMonsoonGarden, alt: "Garden paths soaked green at the height of the monsoon" },
  { image: img.landForest, alt: "Forest canopy washed clean as the monsoon eases" },
  { image: img.journeyTeaValley, alt: "Tea valley under clearing skies in late autumn" },
  { image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of low cloud on a forested slope in Munnar" },
];

export const journey = {
  title: "Hills to forest",
  subtitle: "Munnar to Thekkady",
  // `at` is where the stop sits along the road (0 = start, 1 = end).
  stops: [
    { label: "Blanket Riverside", place: "Munnar", detail: "Bamboo rafting and tea tasting", at: 0, side: "right", image: img.stayRiversideAerial, alt: "Blanket Riverside villas above the river" },
    { label: "Blanket Hotel & Spa", place: "Munnar", detail: "Waterfall views and Ayurveda", at: 0.24, side: "right", image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of the cloud" },
    { label: "The drive south", place: "On the road", detail: "Spice estates and forest roads", at: 0.6, side: "left", image: img.expFoodSpiceGarden, alt: "Cardamom plants in a spice garden" },
    { label: "Blanket Days", place: "Thekkady", detail: "Herping tour and spice walk", at: 1, side: "left", image: img.stayDaysAerial, alt: "Blanket Days among the forest trees in Thekkady" },
  ],
  // Small landscape names written along the road.
  landmarks: [
    { text: "Tea estates", at: 0.11, side: "right" },
    { text: "Cardamom hills", at: 0.44, side: "left" },
    { text: "Periyar forest", at: 0.84, side: "right" },
  ],
  image: img.journeyTeaValley,
  alt: "Tea gardens folding down a valley towards the waterfall in Munnar",
};

export const landscapes = [
  { word: "Forest", place: "Thekkady", stay: "Blanket Days", image: img.landForest, alt: "Blanket Nest tree house in the forest canopy with the Thekkady hills beyond" },
  { word: "River", place: "Munnar", stay: "Blanket Riverside", image: img.landRiver, alt: "River running over rocks below the villas of Blanket Riverside" },
  { word: "Hills", place: "Munnar", stay: "Blanket Hotel & Spa", image: img.landHills, alt: "Waterfall cutting through tea-covered hills in Munnar" },
];

// The photo wall: four columns that drift at different speeds.
export const moments = [
  [
    { image: img.mDeckMist, alt: "Guest on the hilltop deck as mist rises from the valley" },
    { image: img.mKeralaCurry, alt: "Kerala curry served with whole spices" },
    { image: img.mHorseRide, alt: "Horse ride along the garden path beside the river" },
    { image: img.mOvenPizza, alt: "Chef sliding a pizza from the wood-fired oven as a guest watches" },
    { image: img.mCandleGazebo, alt: "Candlelit dinner in a forest gazebo at night" },
  ],
  [
    { image: img.mPicnicMist, alt: "Family picnic on the hillside in the mist" },
    { image: img.mPoolSplash, alt: "Guests splashing in the infinity pool" },
    { image: img.mMehendi, alt: "Mehendi being drawn on a guest's hand" },
    { image: img.mOutdoorGames, alt: "Guests playing badminton on the lawn" },
  ],
  [
    { image: img.mYoga, alt: "Morning yoga on the deck above the valley" },
    { image: img.mTeaTasting, alt: "Tea tasting with a local host" },
    { image: img.mViewpointUmbrella, alt: "Couple at a viewpoint over the valley, sheltering under an umbrella" },
    { image: img.mPoolRain, alt: "Couple under an umbrella at the pool in the monsoon cloud" },
    { image: img.mParradice, alt: "Guest at the thatched Parradice bar in the garden" },
  ],
  [
    { image: img.mDeckCouple, alt: "Couple sharing breakfast on the hilltop deck" },
    { image: img.mMocktails, alt: "Mocktails on a table by the window" },
    { image: img.mPoolVillaView, alt: "Guest at the pool villa window looking over the river" },
    { image: img.mCandleDeck, alt: "Couple at a candlelit table on the pool deck" },
    { image: img.mPavillionBath, alt: "Bath beside a large window in the Blanket Pavillion" },
    { image: img.journeyTeaValley, alt: "Tea gardens folding into the valley at the close of day" },
  ],
];

export const offers = [
  { title: "Best available rate", text: "When our direct-booking promise is confirmed, its full terms will appear here." },
  { title: "Welcome amenities", text: "Direct-booking experiences and inclusions will be shown here once confirmed." },
  { title: "Flexible change & cancellation", text: "Clear change and cancellation terms will accompany every available rate." },
];

export const journal = [
  {
    category: "History",
    title: "The story of Munnar's tea hills",
    image: img.journalTeaHills,
    alt: "Tea estates folding across the hills of Munnar",
    thumb: img.journalTeaHillsThumb,
    thumbAlt: "Blanket Hotel perched on the ridge above a waterfall, wrapped in cloud and tea gardens",
  },
  {
    category: "Wildlife",
    title: "Living beside the forest in Thekkady",
    image: img.journalForestBird,
    alt: "Bird perched on a branch in the Thekkady forest",
    thumb: img.journalForestThumb,
    thumbAlt: "Tree frog spotted on a night herping tour in Thekkady",
  },
  {
    category: "Routing",
    title: "A guide to the seasons of the Western Ghats",
    image: img.journalMonsoonGarden,
    alt: "Lamp-lit garden path disappearing into monsoon mist",
    thumb: img.journalSeasonsThumb,
    thumbAlt: "Lamp-lit villas above the river weir at dusk in Munnar",
  },
  {
    category: "Nature",
    title: "Walking the forests and shola woods of the Western Ghats",
    image: img.landForest,
    alt: "Dense green forest canopy in the Western Ghats",
    thumb: img.landForest,
    thumbAlt: "Dense green forest canopy in the Western Ghats",
  },
];

export const commitments = [
  { value: "[12]", label: "Nature and conservation measure" },
  { value: "[12]", label: "Community and CSR measure" },
  { value: "[12]", label: "Local sourcing measure" },
];

export const footerColumns = [
  { title: "Stays", links: stays.map((s) => ({ label: s.short, href: "#stays" })) },
  { title: "Explore", links: nav.slice(1, 6).map(({ label, href }) => ({ label, href })) },
  {
    title: "Blanket",
    links: ["Our story", "Responsible Blanket", "Press", "Careers", "Travel partners", "Contact"].map((label) => ({ label, href: label === "Responsible Blanket" ? "#responsible" : label === "Careers" ? "/careers" : "#book" })),
  },
  { title: "Follow", links: ["Instagram", "Facebook", "YouTube", "LinkedIn"].map((label) => ({ label, href: "#" })) },
];
