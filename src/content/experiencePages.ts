// SEO copy for the experience pages. Slugs and target keywords come from the client's keyword sheet
// ("keyword data - mother website").
export const experiencesIndex = {
  path: "/experiences",
  keyword: "Experience",
  metaTitle: "Experiences in Kerala: nature, culture, plantations and wellness",
  metaDescription:
    "Explore every experience at Blanket Hotels & Resorts in Munnar and Thekkady: wildlife and nature walks, local culture and craft, plantation and food experiences, wellness and adventure.",
  h1: "Experiences from dawn to dusk",
  intro:
    "Spend your hours exploring soil, spice, forest and open sky. These are the experiences guests enjoy at our resorts in Munnar and Thekkady, led by people who grew up here.",
  more: [
    "Every stay at Blanket Hotels & Resorts can be shaped around what you like to do. Some guests spend their days in the forest with a naturalist, others learn a craft, taste tea on a plantation, or do very little at all.",
    "Choose a theme below to see everything it includes. Experiences are led by local hosts, and availability can vary by resort and season, so ask the team when you book.",
  ],
  faqs: [
    { q: "What experiences can I enjoy at Blanket Hotels & Resorts?", a: "Guests can choose from nature and wildlife experiences, local culture and craft, plantation and food experiences, wellness and slow living, and adventure and play. Each theme has its own page listing the activities in it." },
    { q: "Are the experiences included in the room rate?", a: "Please ask the team when you book. Inclusions and any extra charges can vary by resort, activity and season." },
    { q: "Do all three resorts offer the same experiences?", a: "Not exactly. Munnar and Thekkady have different landscapes, so some activities are specific to one place. The photo caption on each page shows which resort it was taken at." },
    { q: "Are the experiences suitable for children and families?", a: "Many are. Tell the team the ages of your group when you book and they will suggest the right activities." },
    { q: "Should I book experiences in advance?", a: "It is best to ask when you reserve your stay, especially for guided activities and treatments, so the team can plan around your dates." },
  ],
};

export const experiencePages: Record<string, { keyword: string; metaTitle: string; metaDescription: string; h1: string }> = {
  // The keyword sheet has no slug for this one yet, so "adventure-play" is a placeholder. Update the
  // slug here and in site.ts (experiences) if the SEO team picks another.
  "adventure-play": {
    keyword: "Adventure & play experiences",
    metaTitle: "Adventure and play experiences in Munnar and Thekkady",
    metaDescription:
      "Rope activities, archery, bamboo rafting, cycling, horse riding, fishing, camp fires and games: adventure and play experiences at Blanket Hotels & Resorts in Munnar and Thekkady.",
    h1: "Adventure and play experiences",
  },
  "nature-wildlife": {
    keyword: "Nature experiences / Wildlife experiences",
    metaTitle: "Nature and wildlife experiences in Kerala",
    metaDescription:
      "Get close to wildlife at sunrise and sunset with local naturalists: herping tours, nature walks and watch towers at Blanket Hotels & Resorts in Munnar and Thekkady.",
    h1: "Nature and wildlife experiences",
  },
  "crafting-local-culture": {
    keyword: "Local cultural / crafting experiences",
    metaTitle: "Local culture and crafting experiences in Kerala",
    metaDescription:
      "Drape a kasavu saree, draw traditional kolam and enjoy mehendi sessions with local artisans: cultural and crafting experiences at Blanket Hotels & Resorts.",
    h1: "Local culture and crafting experiences",
  },
  plantation: {
    keyword: "Plantation Experiences",
    metaTitle: "Plantation and food experiences in Munnar and Thekkady",
    metaDescription:
      "Walk through spice, pepper and coffee plantations, taste tea and watch cooking demonstrations: plantation experiences at Blanket Hotels & Resorts.",
    h1: "Plantation and food experiences",
  },
  "wellness-slow-living": {
    keyword: "Wellness & Slow Living experiences",
    metaTitle: "Wellness and slow living experiences in Kerala",
    metaDescription:
      "Ayurveda, yoga, mountain-air picnics and space to unwind: wellness and slow living experiences at Blanket Hotels & Resorts in Munnar and Thekkady.",
    h1: "Wellness and slow living experiences",
  },
};

// Longer page content. Written as general, season-neutral copy: no prices, timings, group sizes or
// guarantees. Confirm specifics with each resort before adding any.
import type { PhotoKey } from "./photos";

export type ExperienceDetail = {
  lead: string; // short standfirst under the h1
  about: string[]; // body paragraphs
  heroPhoto?: PhotoKey; // overrides the experience card photo at the top of the page
  aboutPhoto?: PhotoKey; // leave out to show the About text on its own
  listPhoto?: PhotoKey; // when set, activities are shown as a list beside this one photo
  activities: { name: string; text: string; photo?: PhotoKey }[];
  gallery: PhotoKey[]; // "Moments" strip: photos from our resorts, each captioned with its property
  notes: { title: string; text: string }[]; // "good to know" cards
  faqs: { q: string; a: string }[];
};

export const experienceDetails: Record<string, ExperienceDetail> = {
  "adventure-play": {
    lead: "Rope courses, bamboo rafts, horse trails and open paths, for guests who like to spend the day moving.",
    about: [
      "The hills and rivers around Munnar and Thekkady make a natural playground. There are forest canopies to cross, trails to cycle, rivers to drift down and open ground to try something new.",
      "Our adventure and play experiences mix gentle thrills with plenty of laughter. They are led by local hosts, planned with safety first, and suited to families, friends and anyone who wants a more active day between slow mornings and quiet evenings.",
      "You can pick one activity for a morning or build a full day around several. Everything starts and ends at the resort.",
    ],
    aboutPhoto: "daysZipline",
    activities: [
      { name: "Rope activities", text: "Cross rope bridges and canopy lines high among the trees, with guides and safety equipment at every step.", photo: "daysRopeBridge" },
      { name: "Archery", text: "Learn the basics of the bow and take aim at a target, a relaxed challenge for families and friends to enjoy together.", photo: "riversideArchery" },
      { name: "Bamboo rafting", text: "Drift along the water on a bamboo raft with a local guide, with green banks and birdsong around you.", photo: "riversideBambooRafting" },
      { name: "Cycling", text: "Ride quiet roads and trails past tea, spice and forest country at your own pace.", photo: "riversideCycling" },
      { name: "Horse riding", text: "Ride a gentle horse along stone paths beside the river, led by a handler who walks every step with you.", photo: "riversideHorseRidePath" },
      { name: "Airgun shooting", text: "Try your aim at a supervised airgun range, a friendly contest for friends and families.", photo: "riversideAirgun" },
      { name: "Fishing", text: "Cast a line at the pond and wait for a bite, a slow, quiet pastime that suits children and grown-ups alike.", photo: "riversideFishing" },
      { name: "Fish feeding", text: "Scatter feed at the garden pond and watch the fish rise, a gentle activity that little ones love.", photo: "riversideFishFeeding" },
      { name: "Camp fire", text: "Gather around an open fire on the lawn in the evening, with the hills going dark around you.", photo: "riversideCampfire" },
      { name: "Outdoor games", text: "Games on the open lawn for families and friends, with plenty of space to run about.", photo: "riversideOutdoorGames" },
      { name: "Board games", text: "When the weather turns, settle into the lounge for chess and other board games.", photo: "riversideBoardGames" },
      { name: "Archery", text: "Draw a bow and aim for the target on the garden range.", photo: "daysArchery" },
      { name: "Airgun shooting", text: "Take aim on a supervised range, a friendly contest for friends and families.", photo: "daysAirgun" },
      { name: "Cycling", text: "Take a bicycle down quiet forest trails at your own pace.", photo: "daysCycling" },
      { name: "Camp fire", text: "An evening fire in front of the cottages, with warm light and cool hill air.", photo: "daysCampfireNight" },
      { name: "Kids play area", text: "A garden play area with swings, slides and space for little ones to run.", photo: "daysKidsSlide" },
      { name: "Table tennis", text: "A friendly match on the table in the games room, with the forest in view through the windows.", photo: "daysTableTennis" },
      { name: "Snooker", text: "Take a turn at the snooker table in the games room when the weather turns.", photo: "daysSnooker" },
      { name: "Drawing", text: "Set up an easel in the art corner and paint or draw at your own pace.", photo: "daysDrawing" },
      { name: "Zipline", text: "Glide through the trees on the zipline, with a guide and harness for every guest.", photo: "daysZipline" },
      { name: "Rope adventure course", text: "Walk the swing walk, Burma bridge and other rope elements strung between the trees.", photo: "riversideSwingWalk" },
    ],
    gallery: ["riversideBurmaBridge", "daysRopeCanopyWalk", "riversideHorseRideRiver", "daysCampfireNight"],
    notes: [
      { title: "Safety comes first", text: "Trained local hosts guide each activity and explain what to expect before you begin." },
      { title: "Choose your own pace", text: "Pick a single short activity or a full day of them. Ask the resort team what suits your group." },
      { title: "Best with the weather", text: "Conditions change with the seasons, and some activities may pause in heavy rain. The team will advise on the day." },
    ],
    faqs: [
      { q: "What adventure activities can I do at Blanket resorts?", a: "Guests can enjoy rope activities, archery, bamboo rafting, cycling, horse riding, airgun shooting, fishing, fish feeding, a camp fire, outdoor games and board games. Availability varies by resort and season, so please check when you book." },
      { q: "Are adventure activities suitable for children and families?", a: "Many are. Please tell the team the ages of everyone in your group so they can suggest the right activities and check any age or height requirements." },
      { q: "Do I need to be very fit?", a: "No. Activities range from gentle to energetic, and you can choose what suits your group." },
      { q: "What is the best time for adventure activities in Munnar and Thekkady?", a: "Dry, cooler months are usually the most comfortable for outdoor activities. Our seasonal guide explains what each month is like in both places." },
    ],
  },
  "nature-wildlife": {
    lead: "Forest edges, quiet trails and a high view over the canopy, with local people who know the land by heart.",
    about: [
      "The hills of Munnar and the forests around Thekkady are some of the most alive places in Kerala. Birds call before sunrise, frogs and reptiles appear after rain, and the light changes the whole forest every hour.",
      "Our nature and wildlife experiences are about slowing down and noticing. You walk with people who grew up here, learn to read the trail, and see the landscape the way they do. Nothing is rushed, and nothing is staged.",
      "These experiences are arranged around the resorts in Munnar and Thekkady, so you can head out in the early morning or at dusk and be back for a warm meal and a comfortable bed.",
    ],
    aboutPhoto: "daysNatureMinivet",
    activities: [
      { name: "Herping tour", text: "Search for frogs, lizards and other small creatures after dark or after rain, with a guide who knows where to look and how to leave every animal undisturbed.", photo: "daysHerpingFrog" },
      { name: "Nature walk", text: "A gentle walk through plantation edges and forest paths, pausing for birds, butterflies, trees and the small details most visitors walk past.", photo: "daysNatureWalkAerial" },
      { name: "Watch tower", text: "Climb to a quiet vantage point and watch the valley wake up or settle into evening, with a wide view over the trees.", photo: "riversideWatchTower" },
      { name: "Nature walk", text: "Stroll along a path through a bamboo forest, with time to stop, look up and listen.", photo: "riversideBambooWalk" },
    ],
    gallery: ["daysNatureTreeFrog", "daysNatureSpider", "riversideWatchTowerAerial"],
    notes: [
      { title: "Led by local hosts", text: "Guides come from the area and share what they know of the plants, birds and animals around you." },
      { title: "Light on the land", text: "We keep groups small in spirit and follow simple rules: stay on the trail, keep voices low, leave nothing behind." },
      { title: "Best at the edges of the day", text: "Early mornings and evenings are usually the most rewarding. Ask the resort team what suits your dates." },
    ],
    faqs: [
      { q: "What nature and wildlife experiences can I book at Blanket resorts?", a: "Guests can enjoy a herping tour, guided nature walks and time at a watch tower. Availability can vary by resort and season, so please ask the team when you book." },
      { q: "Do I need any experience to join a nature walk?", a: "No. The walks are designed for curious guests of different ages and fitness levels. Wear comfortable shoes and bring a light layer." },
      { q: "When is the best time for wildlife and nature experiences in Kerala?", a: "The cooler months and the days just after rain are often good for birds and small wildlife, and the forest looks very different in every season. Our seasonal guide for Munnar and Thekkady explains what each month is like." },
      { q: "Are these experiences available in both Munnar and Thekkady?", a: "Both destinations offer rich nature, though the landscape differs: tea hills and shola forest in Munnar, spice and forest country in Thekkady. Check with your chosen resort for what is arranged there." },
    ],
  },
  "crafting-local-culture": {
    lead: "Wear the clothes, learn the patterns and share a little of everyday Kerala with the people who live it.",
    about: [
      "Kerala's culture shows up in small, beautiful things: the cream and gold of a kasavu saree, a kolam drawn on the doorstep at dawn, henna patterns made for festivals and celebrations.",
      "Our local culture and craft experiences let you take part rather than watch. A local host guides each activity, explains what it means, and makes sure you leave with a story, and often something you made yourself.",
      "They sit naturally alongside a stay in Munnar or Thekkady, and they are a warm way to spend an afternoon with family or friends.",
    ],
    heroPhoto: "riversideAttire",
    aboutPhoto: "riversideKolam",
    listPhoto: "riversideMehendi",
    activities: [
      { name: "Kerala attire", text: "Be dressed in classic Kerala attire, including the kasavu saree and mundu, and have your portraits taken against the hills.", photo: "riversideAttire" },
      { name: "Kolam", text: "Learn to draw a kolam, the traditional floor pattern, and hear what the designs and the daily ritual mean.", photo: "riversideKolam" },
      { name: "Mehendi", text: "Sit down with a local artist for henna designs inspired by Kerala motifs, a favourite for couples and groups of friends.", photo: "riversideMehendi" },
    ],
    gallery: [],
    notes: [
      { title: "Hands-on, not a performance", text: "You join in, ask questions and learn by doing, with a host beside you at every step." },
      { title: "Made for every kind of group", text: "Families, couples and friends all find something they enjoy, and children are usually keen to take part." },
      { title: "Respectful by design", text: "These traditions belong to the people here. We share them with care and credit the people who keep them alive." },
    ],
    faqs: [
      { q: "What local cultural and crafting experiences are available?", a: "You can try Kerala attire, learn to draw kolam and have mehendi designs done by a local artist. Ask your resort for the current schedule." },
      { q: "Are the cultural experiences suitable for children?", a: "Many are, and children often enjoy them most. Let the team know the ages in your group when you book." },
      { q: "Do I need to bring anything?", a: "No. Everything needed for the activity is provided. Bring a camera, because these are some of the most photogenic moments of a Kerala stay." },
      { q: "Can I take part if I am staying for only a night or two?", a: "Yes. These experiences are short and fit easily into a day. Please check availability with the resort when you book." },
    ],
  },
  plantation: {
    lead: "Walk among spices, coffee and tea, then taste what the land gives, from the bush to the plate.",
    about: [
      "The hills around Munnar and Thekkady grow some of India's best-known crops: pepper, cardamom, coffee and tea. Plantations here are working landscapes, shaped by the families and workers who tend them.",
      "Our plantation and food experiences take you through that landscape and into the kitchen. You see how spices grow, taste tea the way it is meant to be tasted, and watch a Kerala meal come together.",
      "It is one of the most rewarding ways to understand why this region has drawn travellers for centuries.",
    ],
    aboutPhoto: "daysSpiceWalkGuest",
    activities: [
      { name: "Spice plantation walk", text: "Walk through a spice garden and meet pepper, cardamom, clove and more as living plants, with a guide to explain how each is grown and used.", photo: "riversideSpiceWalk" },
      { name: "Tea tasting", text: "Sit down to a guided tasting and learn how the leaf, the processing and the brewing change what ends up in your cup.", photo: "riversideTeaTasting" },
      { name: "Cooking demonstration", text: "Watch a Kerala meal prepared with fresh local spices, and pick up simple techniques you can take home.", photo: "riversideCookingDemo" },
      { name: "Spice plantation walk", text: "Meet pepper, cardamom and other spices growing in the garden, with a guide beside you.", photo: "daysSpiceWalkGuide" },
      { name: "Candlelight dinner", text: "A private table by the pool deck, lit by candles as the evening settles over the hills.", photo: "daysCandleDinnerPoolDeck" },
      { name: "Candlelight dinner", text: "A private table on the river-view deck, with the sound of the water below.", photo: "riversideCandlelightDinner" },
      { name: "The Oven pizza counter", text: "Watch a chef shape and bake pizza in the wood-fired oven, then eat it fresh.", photo: "daysOvenPizza" },
      { name: "Parradice", text: "A thatched, open-air counter set among the trees, where you can sit and be served in the shade.", photo: "daysParradice" },
    ],
    gallery: ["daysPepperPicking", "daysSpiceWalkGuide", "daysKeralaCurry"],
    notes: [
      { title: "From the soil to the table", text: "See where ingredients grow, then taste them in a meal that makes the connection obvious." },
      { title: "Worth a slow morning", text: "Plantation walks are gentle and scenic, and they pair well with a relaxed breakfast or a late-afternoon tasting." },
      { title: "Supports local growers", text: "Spending time on local plantations and with local cooks helps the families who look after this landscape." },
    ],
    faqs: [
      { q: "What plantation experiences can I enjoy near Munnar and Thekkady?", a: "Guests can take a spice plantation walk, join a tea tasting and watch a cooking demonstration. Availability depends on the resort and the season." },
      { q: "Which is better for a spice plantation, Munnar or Thekkady?", a: "Thekkady is especially known for its spice gardens, while Munnar is known for tea and cool hill scenery. Many guests enjoy both." },
      { q: "Is the cooking demonstration suitable for vegetarians?", a: "Please share your dietary needs when you book so the team can plan the menu around them." },
      { q: "Will I be able to buy spices or tea?", a: "Many plantations sell their own produce. Ask your guide about what is available during your visit." },
    ],
  },
  "wellness-slow-living": {
    lead: "Ayurveda, yoga and open-air picnics, with enough quiet to hear the hills.",
    about: [
      "Kerala is the home of Ayurveda, and its hills are an ideal place to let your pace drop. Cool mornings, soft light and the sound of rain make rest feel natural.",
      "Our wellness and slow living experiences give that rest some shape. You can begin the day with yoga, spend an afternoon on an Ayurveda treatment, or take a picnic out into the landscape and stay as long as you like.",
      "They are designed for people who want to arrive tired and leave lighter, without a packed schedule in between.",
    ],
    aboutPhoto: "daysYoga",
    activities: [
      { name: "Ayurveda", text: "Traditional Kerala treatments and therapies carried out by trained practitioners, in the calm of a spa among the hills.", photo: "daysAyurvedaRoom" },
      { name: "Yoga", text: "Start the day with a gentle session in the open air, suited to beginners and regular practitioners alike.", photo: "daysYogaPranayama" },
      { name: "Picnic", text: "A picnic set out in a quiet corner of the landscape, with good food, a view and nowhere else to be.", photo: "daysPicnicFamily" },
      { name: "Ayurveda", text: "Traditional Ayurveda treatments in a calm, quiet treatment room.", photo: "munnarAyurvedaRoom" },
      { name: "Picnic", text: "A picnic spread on the lawn beside the river weir, with the water rushing past.", photo: "riversidePicnicWaterfall" },
      { name: "Outdoor gym", text: "Work out in the open air on simple equipment set among the trees.", photo: "daysOutdoorGym" },
      { name: "Fitness room", text: "A bright gym with treadmills and weights, with windows onto the forest.", photo: "riversideMultiGym" },
      { name: "Hilltop deck", text: "Sit out on the deck with tea and snacks while mist drifts through the valley below.", photo: "daysHilltopDeck" },
      { name: "Infinity pool", text: "Swim at the edge of the hills in a pool that seems to flow into the view.", photo: "daysInfinityPool" },
      { name: "Infinity pool", text: "A glass-fronted infinity pool with the valley and mist beyond.", photo: "munnarInfinityPool" },
    ],
    gallery: ["daysAyurvedaBolus", "munnarAyurvedaRoom", "daysYogaTriangle", "riversidePicnicWaterfall"],
    notes: [
      { title: "Unhurried by design", text: "No rushed itineraries. Pick one thing a day and let the rest of the day follow." },
      { title: "Rooted in Kerala", text: "Ayurveda and yoga are part of life here, and our practitioners and hosts bring that tradition with them." },
      { title: "Good for every pace", text: "Whether you are travelling as a couple, with family or on your own, there is a gentle way to join in." },
    ],
    faqs: [
      { q: "What wellness experiences are offered at Blanket resorts?", a: "Guests can enjoy Ayurveda treatments, yoga and picnics in the landscape. Please check with your resort for current offerings and booking details." },
      { q: "Do I need yoga experience?", a: "No. Sessions suit beginners as well as regular practitioners." },
      { q: "Are Ayurveda treatments suitable for everyone?", a: "Treatments are carried out by trained practitioners. Please mention any health conditions, allergies or pregnancy when you book so they can advise you." },
      { q: "Is Kerala a good place for a slow, restful holiday?", a: "Yes. The hills around Munnar and Thekkady offer cool air, green views and a calm pace, which is why many guests choose them for rest." },
    ],
  },
};
