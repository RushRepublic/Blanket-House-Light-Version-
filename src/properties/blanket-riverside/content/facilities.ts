import { riversideImg as i } from "../images";
import type { FacilitiesContent } from "../../_core/types";

export const facilities: FacilitiesContent = {
  seo: {
    title: "Facilities | Blanket Riverside Resort & Spa, Munnar",
    description: "Riverbabble restaurant, banquet hall, infinity pool, yoga, amphitheatre, riverside deck and fitness centre at Blanket Riverside Resort & Spa in Munnar.",
  },
  banner: {
    eyebrow: "Facilities",
    title: "Facilities shaped by the landscape they sit within",
    image: { src: i.resortAerialRaft, alt: "The resort’s buildings and the river seen from above" },
  },
  intro: "Quietly designed and thoughtfully placed, each space responds to the river, the bamboo forests and the natural rhythm of the surroundings. Everything feels intentional, so you can move through the property at your own pace, guided by mood rather than schedule.",
  items: [
    { name: "Riverbabble restaurant · up to 68 guests", image: { src: i.diningInterior, alt: "The indoor hall of Riverbabble restaurant" } },
    { name: "Banquet & conference hall · 1,450 sq ft", image: { src: i.resortLitNight, alt: "The resort’s lit buildings beside the river at night" } },
    { name: "Infinity pool", image: { src: i.roomPoolInfinity, alt: "An infinity pool edge looking over the river" } },
    { name: "The Riverside Deck", image: { src: i.deckLanterns, alt: "The Riverside Deck with lanterns above the river" } },
    { name: "Amphitheatre & bonfire", image: { src: i.activityCampfire, alt: "A bonfire on the lawn with seating around it" } },
    { name: "Yoga & meditation by the river", image: { src: i.pondMist, alt: "A quiet shaded corner beside the pond under huge trees" } },
    { name: "Fitness centre · multi gym", image: { src: i.gym, alt: "The fitness centre with treadmills and a view of the greenery" } },
    { name: "Riverside picnics", image: { src: i.picnicRiver, alt: "A picnic on the lawn beside the river weir" } },
    { name: "Thatta Kada tea stall", image: { src: i.deckDusk, alt: "The riverside deck at dusk with the valley beyond" } },
  ],
  details: [
    {
      title: "Riverbabble Restaurant",
      paragraphs: [
        "Riverbabble sits amid bamboo groves, with the river nearby and the soft calls of Seven Sisters birds as a backdrop. The menu brings together Kerala, Indian, Asian and continental cuisines.",
        "With seating for up to 68 guests, the restaurant combines comfortable indoor spaces with a deck overlooking the bamboo forest. Signature breakfasts, floating breakfasts and exclusive riverside dining experiences add character to every meal.",
      ],
    },
    {
      title: "Banquet & conference hall",
      paragraphs: [
        "Set beside the river and surrounded by forest, the hall offers a composed setting for celebrations, corporate gatherings, MICE events, seminars and training programmes. An indoor hall of 1,450 sq ft with a raised professional stage and an open layout, it adapts easily to different formats.",
        "Thoughtful décor, coordinated seating and seamless presentation support keep events smooth, while the landscape outside keeps gatherings focused yet relaxed.",
      ],
      facts: ["Theatre style seating: 156 guests", "Cluster seating: 65 guests", "U-shape seating: 50 guests"],
    },
    {
      title: "Fitness centre · multi gym",
      paragraphs: ["Equipped with modern facilities and set amidst greenery, the fitness centre is a calm place to keep up your routine while staying close to nature."],
    },
    {
      title: "Yoga & meditation",
      paragraphs: ["Sessions take place beside the river, accompanied by natural sounds and open surroundings. Guided practices focus on relaxation, mindfulness and balance, encouraging guests to slow down and reconnect."],
    },
    {
      title: "The Riverside Deck",
      paragraphs: [
        "Perched above the river’s rocky stream bed, the deck is an open-air space where the landscape becomes part of the experience, with the flowing water and the wooded plantation beyond. By day it is a place to unwind with a book and listen to birdsong; as evening descends, candle-lit settings bring a softer intimacy, ideal for private gatherings.",
        "Adding a familiar touch of Kerala’s charm is the traditional Thatta Kada experience, serving freshly brewed tea and coffee alongside local savouries inspired by roadside tea stalls.",
      ],
    },
    {
      title: "Amphitheatre",
      paragraphs: ["Set within a landscaped garden lawn, the open-air amphitheatre hosts cultural performances, storytelling sessions, music evenings and curated gatherings. Seating flows across the lawn rather than fixed rows, and as evening sets in, bonfire gatherings add warmth."],
    },
    {
      title: "Infinity pool",
      paragraphs: ["Overlooking the river and framed by lush greenery, the infinity pool offers uninterrupted views. Whether it is a quiet morning dip or a relaxed evening swim, it blends water, sky and landscape into a tranquil escape."],
    },
  ],
};
