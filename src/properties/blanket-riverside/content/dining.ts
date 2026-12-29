import { riversideImg as i } from "../images";
import type { DiningContent } from "../../_core/types";

export const dining: DiningContent = {
  seo: {
    title: "Riverbabble Restaurant | Blanket Riverside Resort & Spa, Munnar",
    description: "Dine at Riverbabble Restaurant, Blanket Riverside Resort. Multi-cuisine dining with Kerala, Indian, Chinese and continental flavours and river views in Munnar.",
  },
  banner: {
    eyebrow: "Dining",
    title: "Flavours of Blanket Riverside",
    image: { src: i.diningHall, alt: "The bright, arched dining hall at Riverbabble restaurant" },
  },
  intro: "Multi-cuisine dining framed by Munnar’s natural beauty: the playful chatter of the Seven Sisters birds, the soft murmur of the Muthirapuzha and the gentle rustle of bamboo shifting in the breeze.",
  venues: [
    {
      id: "riverbabble",
      eyebrow: "Riverbabble Restaurant",
      title: "A setting designed for good food and good views",
      paragraphs: [
        "The name Riverbabble captures exactly what awaits you: the playful chatter of the Seven Sisters birds, the soft murmur of the river and the gentle rustle of bamboo. Before a plate even arrives at your table, the landscape has already begun the conversation.",
        "Choose your spot: the spacious indoor dining hall or the outdoor deck overlooking the bamboo forest, with seating for up to 68 guests.",
      ],
      image: { src: i.diningInterior, alt: "The spacious indoor hall of Riverbabble restaurant with tables set for dinner" },
    },
    {
      id: "menu",
      eyebrow: "The menu",
      title: "A multi-cuisine menu for every palate",
      paragraphs: [
        "Our kitchen draws inspiration from everywhere: Kerala’s homegrown staples, India’s regional dishes, Chinese flavours and continental signatures. The result is a lineup that feels familiar yet surprising, crafted for travellers who love exploring through food.",
      ],
      image: { src: i.diningFamily, alt: "A family dining at Riverbabble in front of the arched live kitchen" },
    },
    {
      id: "breakfast",
      eyebrow: "Mornings",
      title: "Signature breakfast buffet and floating breakfast",
      paragraphs: [
        "Mornings at Riverbabble come with a buffet that feels like a little celebration: fresh bakes, colourful bowls and warm plates.",
        "Guests staying in a Private Pool Villa can have a floating breakfast served right in their own pool, a favourite among honeymooners and couples.",
      ],
      image: { src: i.roomPoolFloat, alt: "A floating breakfast tray in a private pool above the river" },
    },
    {
      id: "riverside-dining",
      eyebrow: "For couples",
      title: "Riverside dining for honeymooners",
      paragraphs: [
        "Couples looking for something intimate can book a private riverside dining experience along the flowing water, a quiet, romantic setup created only for honeymoon guests.",
      ],
      image: { src: i.candleRiver, alt: "A couple at a candle-lit table on a deck above the river" },
    },
    {
      id: "hills",
      eyebrow: "The setting",
      title: "The flavour of the hills, served with a view",
      paragraphs: [
        "Every meal is shaped by the surroundings: the forest line, the cool breeze and the calm of the river nearby. It is dining that feels unhurried, scenic and deeply connected to the place.",
      ],
      image: { src: i.deckRiverView, alt: "The Riverside Deck seen above the rocky stream bed" },
    },
  ],
  gallery: [
    { src: i.diningDetail, alt: "Breadsticks and jars on the Riverbabble bakery shelf" },
    { src: i.candleRiver2, alt: "Two guests toasting at a candle-lit table above the valley" },
    { src: i.candlePoolside, alt: "A candle-lit dinner for two beside the pool" },
    { src: i.candleDeck, alt: "A couple dining on the restaurant deck among the trees" },
  ],
};
