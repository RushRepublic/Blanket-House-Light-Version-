import { monthFaqs, monthGuideDetails, seasons } from "./site";

// The seasonal guide covers two destinations. Munnar's copy lives in site.ts (informed by the
// destination team's guide). Thekkady's month-by-month copy is below: a first draft written in the
// same shape, to be checked by the destination team. Dates, wildlife sightings and access
// conditions vary each year, so the copy says "usually" and points visitors to official notices.

export type DestinationId = "munnar" | "thekkady";

type SeasonCopy = {
  id: string;
  name: string;
  title: string;
  summary: string;
  highlights: string;
  experience: string;
};
type GuideDetail = (typeof monthGuideDetails)[number];
type Faq = { question: string; answer: string };

const thekkadySeasons: SeasonCopy[] = [
  {
    id: "january",
    name: "Wildlife winter",
    title: "What is Thekkady like in January?",
    summary: "Cool, clear mornings and dry forest trails make January one of the best months for wildlife and walking. Spice gardens are in harvest, and the Periyar landscape is at its most comfortable.",
    highlights: "Periyar Lake's boat cruises, Pullumedu's sunrise viewpoint and the spice gardens around Kumily are at their best in the dry, bright weather.",
    experience: "Start with a guided nature walk or an early boat cruise, then spend the afternoon in a spice garden. Pilgrim traffic towards Sabarimala keeps the roads busy, so allow extra travel time.",
  },
  {
    id: "february",
    name: "Dry-season safaris",
    title: "Why visit Thekkady in February?",
    summary: "Dry days and cool evenings keep the forest accessible, and animals begin to gather near the lake as water elsewhere dries. It is a reliable month for birdwatching, spice walks and easy outdoor plans.",
    highlights: "Periyar Lake, the Kumily spice market and the cardamom and pepper estates are rewarding in steady dry weather, with good light for photography.",
    experience: "Pair a boat cruise or bamboo rafting trip with a plantation visit, and keep an evening free for a Kalaripayattu or Kathakali performance in Kumily.",
  },
  {
    id: "march",
    name: "Warm waterholes",
    title: "What makes March special in Thekkady?",
    summary: "Days turn warmer, and early mornings and evenings become the best times to be out. Wildlife tends to move closer to the water, which makes lakeside viewing more rewarding.",
    highlights: "Periyar Lake at dawn and dusk, shaded plantation trails and cooler forest pockets are the most comfortable places to spend the warmer days.",
    experience: "Plan activities for first light and late afternoon, and use the middle of the day for the pool, an Ayurvedic treatment or a slow spice-garden tour.",
  },
  {
    id: "april",
    name: "Spice and festival",
    title: "Why is April a lively month in Thekkady?",
    summary: "April is warm and busy, with Vishu celebrations and the start of the school-holiday season. The much-loved Mangaladevi temple festival usually falls around Chithra Pournami, when the hilltop shrine opens to visitors.",
    highlights: "Kumily's markets, the spice estates and, on festival day, the Mangaladevi Kannagi temple draw visitors from both sides of the Kerala-Tamil Nadu border.",
    experience: "Join the Vishu kani and feast traditions, explore a spice garden in the cooler morning, and check the Forest Department's notices early if you hope to visit the temple festival.",
  },
  {
    id: "may",
    name: "Summer heat",
    title: "What is Thekkady like in May?",
    summary: "May is the warmest month, softened by Thekkady's altitude and by pre-monsoon showers that begin to cool the evenings. Early starts and shaded plans work best.",
    highlights: "Lakeside views, shaded spice gardens and the cooler upland viewpoints give the most comfortable outings, and mangoes and jackfruit are in season.",
    experience: "Choose dawn nature walks and lake cruises, keep afternoons for the resort, and carry a rain layer for sudden evening showers.",
  },
  {
    id: "june",
    name: "Monsoon arrival",
    title: "Why visit Thekkady in June?",
    summary: "The south-west monsoon turns the hills deep green and refills streams and waterfalls. It is a quieter, more atmospheric month, best for travellers who enjoy rain and slow days.",
    highlights: "Mist over the forest, swollen streams and glistening spice gardens make June a photographer's month, with fewer visitors on the trails.",
    experience: "Settle into Ayurveda, long meals and rain-watching from the deck, and go out on guided walks when conditions allow. Wildlife activities depend on the weather and Forest Department rules.",
  },
  {
    id: "july",
    name: "Green and quiet",
    title: "What is Thekkady like in July?",
    summary: "July is one of the wettest months, with heavy showers, mist and an intensely green forest. It suits wellness stays, reading, and slow mornings with the rain on the canopy.",
    highlights: "The forest is at its lushest, frogs and other small wildlife become active, and the resort setting is calm and quiet.",
    experience: "A natural month for Ayurvedic therapies and the Karkidakam wellness tradition, plus guided herping or nature walks with a trained naturalist when it is safe to go out.",
  },
  {
    id: "august",
    name: "Onam month",
    title: "Why is August a good time for Thekkady?",
    summary: "Rain begins to ease in patches, and Onam brings pookalams, feasts and cultural programmes across Kerala. The hills are green, and cardamom picking starts in the spice estates.",
    highlights: "Kumily's festive markets, plantation visits as the cardamom season begins, and breaks in the rain for walks and short drives.",
    experience: "Join an Onasadya feast and see pookalam designs, visit a spice estate, and plan outdoor time in the dry spells between showers.",
  },
  {
    id: "september",
    name: "Rain and renewal",
    title: "What is Thekkady like in September?",
    summary: "September stays green and fresh, with showers that gradually lessen. It is calm and less crowded, with clearer breaks that suit gentle walks and plantation visits.",
    highlights: "Cardamom estates in harvest, soft light on the lake and a quieter Kumily make this a relaxed month for slow travel.",
    experience: "Take guided nature walks in the clearer hours, tour a spice garden with a tasting, and keep Ayurveda or a pool afternoon ready for rainy spells.",
  },
  {
    id: "october",
    name: "Second showers",
    title: "Why visit Thekkady in October?",
    summary: "October brings a mix of sunny days and afternoon thunderstorms as the north-east monsoon approaches. Festive Navaratri and Dussehra holidays can make some days busier.",
    highlights: "Lake views after rain, vivid greenery and spice estates in harvest give the month a fresh, unhurried feel.",
    experience: "Plan outdoor activities for the morning, expect some afternoon rain, and take part in local Navaratri celebrations where they are open to visitors.",
  },
  {
    id: "november",
    name: "Pilgrim season",
    title: "What is Thekkady like in November?",
    summary: "Rain eases into cooler, clearer weather, and the Sabarimala pilgrimage season begins, bringing more people and traffic to the region. The forest is fresh and the air crisp.",
    highlights: "Periyar Lake, the spice gardens and Pullumedu are rewarding as skies clear, while Kumily's market comes alive with seasonal visitors.",
    experience: "Book boat cruises, walks and transport a little ahead, and use quieter early mornings for the lake and the forest trails.",
  },
  {
    id: "december",
    name: "Festive forest",
    title: "What makes December magical in Thekkady?",
    summary: "Cool, dry weather, Christmas and New Year celebrations and the peak of the cardamom, pepper and coffee harvests make December one of the most popular months in Thekkady.",
    highlights: "Crisp mornings over the forest, spice estates in full harvest and a festive atmosphere across Kumily make it a favourite for families and couples.",
    experience: "Join a Christmas-week celebration, walk through a harvesting spice estate and take an early lake cruise. Book stays and activities well ahead of the holiday rush.",
  },
];

const thekkadyGuide: GuideDetail[] = [
  {
    weather: "Usually 14–28°C, with cool mornings, clear skies and dry, comfortable afternoons.",
    nature: ["Mist lifting off the forest at sunrise", "Hornbills, kingfishers and other forest birds", "Dry, open trails that suit walking", "Herds of elephant and gaur sometimes seen near the water"],
    culture: ["Sabarimala pilgrimage season, with extra travellers on the roads", "Pongal celebrations in nearby Tamil farming communities", "Kathakali and Kalaripayattu performances in Kumily"],
    produce: ["Cardamom picking in the spice estates", "Pepper and coffee in harvest", "Fresh spices at the Kumily market"],
    places: ["Periyar Lake", "Pullumedu viewpoint", "Kumily spice market", "Vandiperiyar tea estates", "Chellarkovil viewpoint"],
    activities: ["Guided nature walks", "Boat cruise on Periyar Lake", "Spice-garden walks and tastings", "Bamboo rafting", "Birdwatching at sunrise", "Evening Kalaripayattu or Kathakali show"],
    planning: "Pack a light jacket for early mornings, breathable clothes, comfortable walking shoes, sunscreen, a cap and binoculars.",
    bestFor: "Wildlife lovers, couples, families, photographers and first-time visitors.",
  },
  {
    weather: "Usually 15–30°C, with cool starts and warm, dry afternoons.",
    nature: ["Dry-season birdlife around the lake edge", "Clear mornings with long views from the hills", "Wild boar, sambar and langurs along the trails"],
    culture: ["Temple festivals in nearby villages", "Evening martial-art and dance performances in Kumily", "Spice-trade traditions at the market"],
    produce: ["Final rounds of the cardamom season", "Pepper vines heavy with fruit", "Coffee drying in estate courtyards"],
    places: ["Periyar Lake", "Kumily spice market", "Pullumedu", "Spice plantations around Kumily", "Vandiperiyar"],
    activities: ["Boat cruise and lakeside birdwatching", "Jungle walks with a naturalist", "Plantation tours with tastings", "Cycling on quiet estate roads", "Cooking class with local spices"],
    planning: "Carry light cotton clothes, a light layer for mornings, sturdy shoes, sunscreen, sunglasses and binoculars.",
    bestFor: "Birdwatchers, families, couples and anyone after easy, dry-weather days.",
  },
  {
    weather: "Usually 18–32°C, warmer in the afternoons with pleasant early mornings and evenings.",
    nature: ["Animals gathering near the lake as water elsewhere dries", "Flame-coloured blooms along forest edges", "Butterflies on warm, sunny trails"],
    culture: ["Temple processions in Kumily and nearby villages", "Spice-garden traditions open to visitors", "Evening cultural shows"],
    produce: ["Mangoes and jackfruit arriving in the market", "Late-season cardamom and pepper", "Honey and fresh spices from local growers"],
    places: ["Periyar Lake", "Shaded spice gardens", "Kumily market", "Forest viewpoints near Pullumedu"],
    activities: ["Early-morning boat cruises", "Dawn nature walks", "Spice-garden visits", "Ayurveda treatments", "Afternoon pool time and sunset on the hilltop deck"],
    planning: "Wear breathable cotton, carry a hat, sunscreen and a refillable water bottle, and plan outings for early or late in the day.",
    bestFor: "Wildlife viewing at the water, couples and families who like early starts.",
  },
  {
    weather: "Usually 20–33°C, warm and humid, with some pre-monsoon showers late in the month.",
    nature: ["Birds active in the early mornings", "Waterholes drawing animals in the heat", "Fresh new growth after the first showers"],
    culture: ["Vishu celebrations with the kani, feast and fireworks", "Chithra Pournami and the Mangaladevi Kannagi temple festival, usually in April or May", "Easter services in nearby churches"],
    produce: ["Mangoes and jackfruit in season", "Spice gardens preparing for the rains", "Fresh turmeric, cinnamon and clove at the market"],
    places: ["Periyar Lake", "Mangaladevi Kannagi temple (festival day only)", "Kumily market", "Spice estates", "Pullumedu"],
    activities: ["Vishu feast and traditions", "Dawn boat cruise or nature walk", "Spice-garden tour with a tasting", "Pool and Ayurveda in the afternoon", "Evening cultural performance"],
    planning: "Pack light cotton clothes, sun protection, a rain jacket for late showers, and comfortable shoes. Book early, as school holidays make this a busy month.",
    bestFor: "Families, festival-goers, spice lovers and travellers who plan around early mornings.",
  },
  {
    weather: "Usually 22–34°C, the warmest month, with humid afternoons and growing pre-monsoon showers.",
    nature: ["Lush new growth after the first rains", "Birds and butterflies active in the cooler hours", "Occasional thunderstorms clearing the air"],
    culture: ["Chithra Pournami festival at Mangaladevi temple in some years", "School-holiday celebrations across Kerala", "Local temple festivals"],
    produce: ["Mango and jackfruit season", "Spices ready for the monsoon", "Fresh cashew and tropical fruit"],
    places: ["Periyar Lake", "Shaded plantation trails", "Kumily market", "Hilltop viewpoints for evening breezes"],
    activities: ["Early-morning walks", "Lake cruise at dawn or dusk", "Cooking class with local spices", "Ayurvedic treatments", "Sundowners on the deck"],
    planning: "Wear light cotton, carry a hat, sunscreen, an umbrella or a light rain jacket, and keep midday for rest.",
    bestFor: "Travellers who enjoy slow days, wellness stays and early-morning adventures.",
  },
  {
    weather: "Usually 21–28°C, with frequent heavy showers, cloud and humid air.",
    nature: ["Streams and small waterfalls running full", "Leaf-green forest and misty ridges", "Frogs, insects and other small wildlife becoming active"],
    culture: ["Quiet monsoon rhythms in village life", "Ayurvedic traditions suited to the season", "Temple rituals and small local gatherings"],
    produce: ["Spice plants flush after the rains", "Fresh seasonal vegetables", "Monsoon-time kitchen specialities"],
    places: ["Resort decks and gardens", "Nearby viewpoints between showers", "Periyar Lake, subject to weather and Forest Department rules"],
    activities: ["Ayurveda and wellness programmes", "Guided monsoon walks when safe", "Rain-watching from the deck", "Cooking classes and tastings", "Reading and slow mornings"],
    planning: "Pack a waterproof jacket, quick-dry clothes, grippy shoes, leech socks for forest walks, and waterproof pouches for phones and cameras.",
    bestFor: "Wellness seekers, photographers, couples and travellers who love the rain.",
  },
  {
    weather: "Usually 20–27°C, wet and cool, with misty, grey days between heavy showers.",
    nature: ["The densest green of the year", "Frogs and reptiles active at night", "Mist drifting across the forest and lake"],
    culture: ["Karkidakam, the traditional wellness month", "Community rituals and temple prayers", "Quieter, more local rhythms"],
    produce: ["Fresh greens and monsoon crops", "Spice estates drenched and glossy", "Seasonal home-style dishes"],
    places: ["Your resort and its gardens", "Viewpoints on clearer days", "Kumily's indoor markets and cafes"],
    activities: ["Ayurvedic therapies", "Guided herping with a naturalist", "Monsoon photography", "Spa afternoons and long lunches"],
    planning: "Bring a good rain jacket, waterproof shoes, quick-dry clothes, insect repellent and a small towel. Keep itineraries flexible.",
    bestFor: "Wellness travellers, naturalists and anyone who wants a quiet, restorative stay.",
  },
  {
    weather: "Usually 21–28°C, with scattered showers easing into brighter spells.",
    nature: ["Fresh, rain-washed forest", "Flowering plants after the monsoon", "Birdsong increasing as rain thins"],
    culture: ["Onam: pookalams, the Onasadya feast and cultural events", "Independence Day celebrations", "Boat races and festive programmes elsewhere in Kerala"],
    produce: ["Cardamom picking begins", "Banana and vegetable markets for the Onam feast", "Fresh jaggery and coconut specialities"],
    places: ["Kumily market in festival mood", "Spice estates", "Periyar Lake on clearer days", "Nearby viewpoints"],
    activities: ["Onam feast and pookalam designs", "Spice-garden tour", "Nature walks between showers", "Ayurveda and pool afternoons"],
    planning: "Carry a light rain jacket, comfortable shoes, light cotton clothes and a small umbrella.",
    bestFor: "Families, culture lovers and travellers who like festive atmosphere with fewer crowds.",
  },
  {
    weather: "Usually 21–29°C, with decreasing rain and brighter, humid days.",
    nature: ["Green slopes and clearing skies", "Butterflies and birds returning to active feeding", "Mist in the early mornings"],
    culture: ["Late Onam celebrations in some years", "Temple festivals as the season turns", "Community harvest traditions"],
    produce: ["Cardamom harvest continuing", "Fresh pepper vines ripening", "Early-season coffee blossoms in places"],
    places: ["Spice estates around Kumily", "Periyar Lake", "Vandiperiyar tea estates", "Pullumedu on clear mornings"],
    activities: ["Guided nature walks", "Plantation tours and tastings", "Bamboo rafting when conditions allow", "Cooking class", "Sunrise at the hilltop deck"],
    planning: "Pack a light rain layer, quick-dry clothes, sturdy shoes, sunscreen and binoculars for clearer mornings.",
    bestFor: "Quiet-season travellers, couples, walkers and food lovers.",
  },
  {
    weather: "Usually 21–29°C, with a mix of bright mornings and thundery afternoon showers.",
    nature: ["Dramatic skies over the forest", "Waterfalls and streams still running", "Birds feeding actively after the rain"],
    culture: ["Navaratri and Dussehra celebrations", "Vidyarambham, the first-letters ceremony, in temples", "Local festive gatherings"],
    produce: ["Cardamom harvest in swing", "Fresh seasonal fruit", "Spice-estate drying yards busy with harvest"],
    places: ["Periyar Lake after rain", "Kumily temples and markets", "Spice estates", "Nearby viewpoints"],
    activities: ["Morning nature walks", "Boat cruise on clearer days", "Spice tours with tastings", "Festive temple visits", "Indoor Ayurveda in the afternoon"],
    planning: "Bring a compact umbrella or rain jacket, comfortable shoes and light layers. Start outdoor plans early.",
    bestFor: "Culture seekers, families on festive holidays and travellers who enjoy dramatic skies.",
  },
  {
    weather: "Usually 17–28°C, with cooler nights, clearer skies and mostly dry days.",
    nature: ["Crisp, clear mornings over the forest", "Migratory birds arriving for the winter", "Clean, fresh air and long views"],
    culture: ["Sabarimala pilgrimage season begins, with more traffic on regional roads", "Karthika Deepam lamp festival in some years", "Early Christmas preparations"],
    produce: ["Cardamom harvest continuing", "Early pepper and coffee ripening", "Fresh spices arriving at the market"],
    places: ["Periyar Lake", "Pullumedu", "Kumily spice market", "Estate roads around Vandiperiyar"],
    activities: ["Early boat cruises", "Guided nature walks", "Birdwatching", "Spice-garden walks", "Cycling on quiet roads"],
    planning: "Carry a light jacket for early mornings and evenings, comfortable walking shoes, sunscreen and binoculars. Book transport ahead during pilgrim season.",
    bestFor: "Birdwatchers, couples, families and travellers who like cool, clear weather.",
  },
  {
    weather: "Usually 14–27°C, with cool, dry mornings and evenings, and pleasant sunny afternoons.",
    nature: ["Clear skies and cool forest air", "Elephants and other wildlife visible near the lake in some years", "Spice gardens glowing in the winter sun"],
    culture: ["Christmas lights, carols and church services in Kumily", "New Year celebrations", "Sabarimala pilgrimage season in full swing"],
    produce: ["Cardamom, pepper and coffee harvests at their peak", "Fresh cinnamon, clove and vanilla at the market", "Festive cakes and local sweets"],
    places: ["Periyar Lake", "Pullumedu viewpoint", "Kumily market", "Spice plantations", "Vandiperiyar"],
    activities: ["Early-morning lake cruise", "Plantation walks during harvest", "Christmas-week celebrations", "Bamboo rafting and nature walks", "Cooking class with fresh spices"],
    planning: "Pack a warm layer for early mornings, light clothes for the afternoon, walking shoes, a camera and binoculars. Book early for the holiday period.",
    bestFor: "Families, couples, festive travellers and wildlife lovers.",
  },
];

const thekkadyFaqs: Faq[][] = [
  [
    { question: "Is January a good time for wildlife in Thekkady?", answer: "Yes. Dry, clear weather makes forest walks and lake cruises comfortable, though sightings depend on luck and the Forest Department's rules." },
    { question: "Will the Sabarimala season affect travel?", answer: "Pilgrim traffic on regional roads is heavier from mid-November to mid-January, so allow extra time and book transport early." },
  ],
  [
    { question: "Is February good for a family trip to Thekkady?", answer: "Yes. Dry, mild days suit spice walks, boat cruises and easy outdoor activities for all ages." },
    { question: "Can I watch Kalaripayattu or Kathakali in Kumily?", answer: "Yes. Several centres in Kumily hold short evening performances, so ask the resort team for timings." },
  ],
  [
    { question: "Is March too hot in Thekkady?", answer: "Afternoons are warm, but altitude and shade keep it manageable. Plan activities for early mornings and evenings." },
    { question: "Is the lake a good place to see animals in March?", answer: "It can be, as animals tend to visit the water more in the dry season, though sightings are never guaranteed." },
  ],
  [
    { question: "Can visitors attend the Mangaladevi temple festival?", answer: "The hilltop temple opens to the public only around Chithra Pournami, usually in April or May, with access arranged by the Forest Department. Check official notices for the date." },
    { question: "Is April busy in Thekkady?", answer: "Yes. School holidays and Vishu bring more visitors, so book stays and activities in advance." },
  ],
  [
    { question: "How hot does Thekkady get in May?", answer: "It is the warmest month, but the altitude keeps it far cooler than the plains, and pre-monsoon showers cool the evenings." },
    { question: "What should I plan in May?", answer: "Early-morning walks and lake cruises, shaded spice-garden visits and relaxed afternoons at the resort." },
  ],
  [
    { question: "Is June a good time to visit Thekkady?", answer: "Yes, if you enjoy rain, greenery and a quieter atmosphere. Keep your plans flexible, as heavy showers can limit outdoor activities." },
    { question: "Are boat cruises on Periyar Lake open during the monsoon?", answer: "They usually run when conditions are safe, but the Forest Department may adjust schedules during heavy rain." },
  ],
  [
    { question: "Is July suitable for Ayurveda?", answer: "Very. July falls in the traditional Karkidakam wellness season, when many people choose Ayurvedic therapies and seasonal diets." },
    { question: "Will I see leeches on forest walks?", answer: "They can be present in the wet season, so guides recommend leech socks and sturdy shoes." },
  ],
  [
    { question: "Can guests experience Onam in Thekkady?", answer: "Yes. Resorts and local communities celebrate with pookalams, the Onasadya feast and cultural programmes." },
    { question: "Is August still rainy?", answer: "Showers ease in patches, so there are drier windows for walks and short drives." },
  ],
  [
    { question: "Is September a quiet month?", answer: "Yes. It is calmer and less crowded, with softer rain and fresh greenery." },
    { question: "What are good activities in September?", answer: "Guided nature walks in the clearer hours, spice-garden tours, tastings and wellness treatments." },
  ],
  [
    { question: "Does it rain a lot in October?", answer: "There can be afternoon thunderstorms, usually after brighter mornings, so plan outdoor activities early in the day." },
    { question: "Are there festivals in October?", answer: "Navaratri and Dussehra are celebrated locally, with some temples holding special events and Vidyarambham ceremonies." },
  ],
  [
    { question: "When does the Sabarimala season start?", answer: "The pilgrimage season usually begins in mid-November and continues to mid-January, bringing busier roads in the region." },
    { question: "Is November good for birdwatching?", answer: "Yes. Clearer skies and arriving migratory birds make early mornings rewarding." },
  ],
  [
    { question: "Is December crowded in Thekkady?", answer: "It is one of the busiest months, with Christmas, New Year and pilgrim traffic, so book stays and activities well ahead." },
    { question: "What is harvested in December?", answer: "Cardamom, pepper and coffee are usually in harvest in the spice estates, and plantation walks are especially lively." },
  ],
];

export const destinations = {
  munnar: {
    id: "munnar" as const,
    label: "Munnar",
    basePath: "/seasons",
    seasons: seasons as SeasonCopy[],
    guide: monthGuideDetails as GuideDetail[],
    faqs: monthFaqs as Faq[][],
  },
  thekkady: {
    id: "thekkady" as const,
    label: "Thekkady",
    basePath: "/seasons/thekkady",
    seasons: thekkadySeasons,
    guide: thekkadyGuide,
    faqs: thekkadyFaqs,
  },
};

export const destinationList = [destinations.munnar, destinations.thekkady];
