import { hotelImg as i } from "../images";
import type { DiningContent } from "../../_core/types";

export const dining: DiningContent = {
  seo: {
    title: "Dining | Multi-Cuisine Restaurant & Falls View | Blanket Hotel & Spa, Munnar",
    description: "Multi-cuisine dining, the open-air Falls View restaurant and 24-hour room dining at Blanket Hotel & Spa, Munnar, with Kerala, Indian and international dishes.",
  },
  banner: {
    eyebrow: "Dining",
    title: "A meal with the hills in view",
    image: { src: i.restaurant27, alt: "The multi-cuisine restaurant with set tables and tall windows onto the hills" },
  },
  intro: "Dining at Blanket is an experience to savour. Our restaurant team, led by the executive chef, serves local and international dishes crafted from fresh, locally sourced ingredients.",
  venues: [
    {
      id: "multi-cuisine",
      eyebrow: "Multi-cuisine restaurant",
      title: "The world on your table",
      paragraphs: [
        "Our multi-cuisine restaurant serves a range of traditional and international cuisines, from Kerala flavours and Indian classics to continental, oriental and pan-Asian favourites.",
        "The executive chef is on hand to prepare any dish you wish for, and guests can join the chef to cook a favourite dish of their own.",
      ],
      image: { src: i.restaurant24, alt: "The multi-cuisine restaurant with wooden tables, cane chairs and warm lighting" },
    },
    {
      id: "falls-view",
      eyebrow: "Falls View restaurant",
      title: "Café-bistro style, open to the valley",
      paragraphs: [
        "An open-air restaurant inspired by the café bistros of the Italian countryside. Sit among the plants and look out over the valley and the Attukad Waterfalls as you sip a freshly brewed cup of tea.",
      ],
      image: { src: i.fallsView12, alt: "A guest having breakfast at the Falls View restaurant with the waterfall beyond the rail" },
    },
    {
      id: "room-dining",
      eyebrow: "Room dining",
      title: "Served to your room, any time of day",
      paragraphs: [
        "Too comfortable to get out of bed? Our room dining service runs 24 hours and is just a phone call away, whether it is a midnight dessert craving or breakfast served in the cosiness of your bed.",
        "Prefer a quiet dinner under the stars? We can serve it on your private balcony, or arrange a candle-lit meal for two.",
      ],
      image: { src: i.roomPresidentialLivingRoom, alt: "A laid dining table in the Presidential Suite living area, beside a balcony" },
    },
  ],
  gallery: [
    { src: i.restaurant28, alt: "The restaurant dining hall with arched wood screens" },
    { src: i.fallsView15, alt: "Rattan chairs and tables at the Falls View restaurant among plants" },
    { src: i.fallsView16, alt: "A wooden table at the Falls View restaurant beside a wall of plants" },
    { src: i.fallsView19, alt: "The open-air restaurant with a view of the tea hills" },
  ],
};
