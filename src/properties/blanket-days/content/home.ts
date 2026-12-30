import { daysImg as i } from "../images";
import type { HomeContent } from "../../_core/types";

export const home: HomeContent = {
  seo: {
    title: "Blanket Days Resort & Spa | Luxury Resort in Thekkady, Kerala",
    description:
      "Stay in private cottages, tree houses and pool villas among the spice plantations of Thekkady. Infinity pool, Ayurveda spa, fine dining and forest adventures at Blanket Days Resort & Spa.",
  },
  hero: {
    eyebrow: "Thekkady, Kerala",
    title: "Escape to elegance, embrace serenity",
    lede: "Private cottages and tree houses in the evergreen heart of Thekkady, where birds replace your morning alarm.",
    image: { src: i.daysHeroDusk, alt: "Blanket Days Resort & Spa at dusk, its lit cottages and pool set among forested Thekkady hills", focus: "50% 60%" },
  },
  welcome: {
    eyebrow: "Welcome to Blanket Days",
    title: "A resort that slows you down",
    subtitle: "Hidden within the evergreen heart of Thekkady",
    paragraphs: [
      "Blanket Days Resort & Spa sits among rolling hills and untouched greenery, and invites you to slow down and live at a gentler pace.",
      "Each private cottage is designed for space, quiet and scenic views. The resort has a premium Ayurveda spa, an infinity pool, a fine-dining restaurant, wellness experiences and activities inspired by the forest around it.",
      "Whether you want a romantic hideaway, a restful wellness break or a family holiday, you will find personal service and a calm setting where refined hospitality blends into nature.",
    ],
    link: { label: "More about the resort", href: "about" },
    images: [
      { src: i.exteriorPool, alt: "Aerial view of the Blanket Days pool and thatched roofs among the trees" },
      { src: i.facilityHilltopView, alt: "Guests on the hilltop deck looking out over misty Thekkady hills" },
      { src: i.facilityPoolKids, alt: "Families playing in the infinity pool with green hills behind" },
      { src: i.exteriorCottages, alt: "Thatched cottages set into the forest, seen from above" },
    ],
  },
  rooms: {
    eyebrow: "Rooms & cottages",
    title: "Four ways to stay in the forest",
    lede: "From spice-garden cottages to a tree house above the canopy and a private pool villa.",
  },
  features: [
    {
      id: "dining",
      eyebrow: "Chamomile restaurant",
      title: "A gastronomic journey amidst nature’s bounty",
      body: "Open-air multi-cuisine dining among the spice plantations. Herbs and vegetables come fresh from our own garden, and the kitchen cooks everything from Kerala classics to global favourites, with live cooking demonstrations for curious guests.",
      image: { src: i.diningTerrace, alt: "The Chamomile restaurant terrace looking over the forest" },
      link: { label: "Explore dining", href: "dining" },
    },
    {
      id: "wellness",
      eyebrow: "Thulasi Ayurveda spa",
      title: "Serenity and rejuvenation, rooted in Ayurveda",
      body: "Tailored wellness packages and experienced therapists harmonise mind, body and soul, with treatments such as Abhyanga, Shirodhara and Panchakarma, and yoga on the deck.",
      image: { src: i.wellnessTreatment, alt: "An Ayurveda treatment on a terrace with the hills behind" },
      link: { label: "Discover wellness", href: "wellness" },
    },
    {
      id: "spices",
      eyebrow: "Spices & Thekkady",
      title: "A walk through the world of spices",
      body: "Beneath the forest canopy of Thekkady lies another treasure: the spice gardens. Walk the plantation with our guides and see where the flavours of Kerala begin.",
      image: { src: i.daysSpiceWalkGuide, alt: "A guide showing a guest cardamom plants on the spice plantation walk" },
      chips: ["Cardamom", "Black pepper", "Cloves", "Cinnamon", "Nutmeg & mace", "Ginger & turmeric", "Vanilla"],
    },
    {
      id: "activities",
      eyebrow: "Activities",
      title: "Adventure and play, forest style",
      body: "A high-ropes course, zip line, archery, cycling and a kids’ park, plus nature walks, bird watching and indoor games for slower afternoons.",
      image: { src: i.activityRopeHarness, alt: "A guest on the rope course among the trees" },
      link: { label: "See activities", href: "activities" },
      chips: ["Zip line", "Burma bridge", "Snake path", "Cargo net", "Archery", "Board games"],
    },
  ],
  cta: {
    title: "Book your blissful getaway to Blanket Days",
    body: "Your sanctuary in Thekkady awaits. Immerse yourself in luxury, nature and serenity, and embrace the art of unwinding in style.",
  },
};
