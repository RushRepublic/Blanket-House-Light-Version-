import { daysImg as i } from "../images";
import type { DiningContent } from "../../_core/types";

export const dining: DiningContent = {
  seo: {
    title: "Chamomile Restaurant | Dining at Blanket Days, Thekkady",
    description: "Multi-cuisine, farm-to-table dining at the Chamomile restaurant among the spice plantations of Thekkady, plus candle-light dinners and a wood-fired pizza counter.",
  },
  banner: {
    eyebrow: "Chamomile restaurant",
    title: "A gastronomic journey amidst nature’s bounty",
    image: { src: i.diningHall, alt: "The airy Chamomile restaurant hall with tables set for dinner" },
  },
  intro:
    "Nestled among fragrant spice plantations and gardens, Chamomile is a culinary haven for a varied, multi-cuisine meal. The aroma of freshly picked herbs and vegetables from our own garden goes into every dish.",
  venues: [
    {
      id: "farm-to-table",
      eyebrow: "Farm to table",
      title: "Fresh from our own garden",
      paragraphs: [
        "Our approach is simple and sustainable. Many of the vegetables and herbs used in the kitchen come straight from our vegetable garden, so each dish carries the goodness of locally grown, organic produce.",
      ],
      image: { src: i.diningBreakfast, alt: "A breakfast spread with fresh fruit, idiyappam and Kerala sides" },
    },
    {
      id: "kitchen",
      eyebrow: "Our kitchen",
      title: "The expertise of our culinary team",
      paragraphs: [
        "A talented chef and a passionate team curate a menu that showcases the best of local and international flavours, from traditional Kerala delicacies to global favourites, blending innovation with authenticity.",
        "For guests who want a deeper connection with food, live cooking demonstrations let you explore the nuances of different cuisines and learn special recipes first-hand.",
      ],
      image: { src: i.diningCurry, alt: "A Kerala curry in a brass pot garnished with whole spices" },
    },
    {
      id: "ambience",
      eyebrow: "The ambience",
      title: "Dining amidst nature’s symphony",
      paragraphs: [
        "Open-air seating sits among the greenery, so you can enjoy your meal while the forest plays its own music. The panoramic views of the spice plantations and gardens make for a memorable table.",
      ],
      image: { src: i.diningTerrace, alt: "The open terrace of the restaurant looking out over the forest" },
    },
    {
      id: "oven",
      eyebrow: "The Oven",
      title: "Wood-fired pizza, made in front of you",
      paragraphs: ["The Oven pizza counter serves fresh, wood-fired pizzas and is a relaxed stop for families and groups."],
      image: { src: i.diningOven, alt: "A chef at The Oven pizza counter beside the wood-fired oven" },
    },
    {
      id: "candle-light",
      eyebrow: "Dine under the stars",
      title: "Candle-light dinners for two",
      paragraphs: ["Celebrate with a private table in a garden gazebo or beside the pool, lit by lanterns and the night sky."],
      image: { src: i.diningCandleGazebo, alt: "A couple having a candle-light dinner in a lit garden gazebo at night" },
    },
  ],
  gallery: [
    { src: i.diningDrinks, alt: "Colourful mocktails with fresh fruit and mint" },
    { src: i.diningDessert, alt: "A plated cheesecake dessert" },
    { src: i.diningPizza, alt: "A freshly baked pizza being cut" },
    { src: i.diningBuffet, alt: "A colourful buffet spread" },
  ],
};
