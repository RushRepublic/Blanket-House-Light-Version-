import { daysImg as i } from "../images";
import { roomDetails } from "./room-details";
import type { RoomsContent } from "../../_core/types";

export const rooms: RoomsContent = {
  seo: {
    title: "Rooms & Cottages | Blanket Days Resort & Spa, Thekkady",
    description: "Spice-garden cottages, jacuzzi pavilions, forest tree houses and a private pool villa at Blanket Days Resort & Spa in Thekkady, Kerala.",
  },
  banner: {
    eyebrow: "Rooms & cottages",
    title: "Surrounded by nature, sheltered in comfort",
    image: { src: i.stayDaysAerial, alt: "Aerial view of the Blanket Days cottages among the forest canopy" },
  },
  rooms: [
    {
      id: "elettaria",
      detail: roomDetails["elettaria"],
      name: "Blanket Elettaria",
      tagline: "Spice plantations welcome you here",
      paragraphs: [
        "Stay among the serene spice gardens of Kumily at Blanket Elettaria, with 21 well-designed cottages set in greenery and fresh air. Some are duplex cottages with four spacious rooms over two levels; others are single-storey with two rooms on the ground floor.",
        "Couples and families love the private balcony and the landscape that opens up in front of it. Rooms have air conditioning, Wi-Fi and nature views, with elegant interiors and spacious bathrooms.",
      ],
      facts: ["21 cottages", "Private balcony", "Spice-garden setting", "Wi-Fi and air conditioning"],
      images: [
        { src: i.roomElettariaBedroom, alt: "Bedroom of a Blanket Elettaria cottage with a view of the forest" },
        { src: i.roomElettariaBalcony, alt: "Private balcony of a Blanket Elettaria cottage above the trees" },
        { src: i.roomElettariaBath, alt: "Bathroom with a soaking tub in a Blanket Elettaria cottage" },
        { src: i.roomElettariaExterior, alt: "A Blanket Elettaria cottage with a stone path leading to it" },
      ],
    },
    {
      id: "pavilion",
      detail: roomDetails["pavilion"],
      name: "Blanket Pavilion",
      tagline: "Scenery that wows you",
      paragraphs: [
        "Step onto your balcony and the valley opens up in front of you, with a lush garden and the sparkling pool below. Each pavilion has its own jacuzzi inside the cottage, so you can unwind and daydream in style.",
        "It is a favourite for honeymooners and anyone who wants a quiet, elevated view.",
      ],
      facts: ["Private jacuzzi", "Valley-view balcony", "Close to the pool"],
      images: [
        { src: i.roomPavilionBedroom, alt: "Bedroom of a Blanket Pavilion cottage" },
        { src: i.roomPavilionJacuzzi, alt: "The in-room jacuzzi with a window onto the forest" },
        { src: i.roomPavilionBath, alt: "Bathroom of a Blanket Pavilion cottage" },
        { src: i.roomPavilionExterior, alt: "The thatched Blanket Pavilion with a balcony over the garden" },
      ],
    },
    {
      id: "nest",
      detail: roomDetails["nest"],
      name: "Blanket Nest",
      tagline: "The joy of tree-house living",
      paragraphs: [
        "Climb up to your nest and look into the forest from the treetops. A walkway through the trees leads to a tree house that feels adventurous and cosy at once, with every comfort a luxury stay should have.",
        "It is one of the most memorable ways to sleep in the forest.",
      ],
      facts: ["Tree-house stay", "Forest-canopy views", "Wooden walkway entrance"],
      images: [
        { src: i.stayDaysNest, alt: "A thatched Blanket Nest tree house rising above the forest canopy" },
        { src: i.daysNestWalkway, alt: "A wooden walkway through the trees leading to a Blanket Nest" },
        { src: i.roomNestBedroom, alt: "Bedroom inside a Blanket Nest tree house" },
        { src: i.roomNestBalcony, alt: "The balcony of a Blanket Nest looking into the forest" },
        { src: i.roomNestNight, alt: "A Blanket Nest tree house lit up at night" },
      ],
    },
    {
      id: "honeymoon-villa",
      detail: roomDetails["honeymoon-villa"],
      name: "Blanket Honeymoon Villa",
      tagline: "Romance beckons you",
      paragraphs: [
        "Private and unhurried, the Honeymoon Villa has its own plunge pool set in a panoramic view, with the Mottakunnu hilltop as a quiet witness. It is made for couples who want privacy and a little celebration.",
        "Dinner can be set up by the pool under the lights.",
      ],
      facts: ["Private plunge pool", "Hilltop views", "Candle-light dinner on request"],
      images: [
        { src: i.daysHoneymoonPool, alt: "A guest relaxing in the private pool of the Honeymoon Villa" },
        { src: i.roomHoneymoonBedroom, alt: "Bedroom of the Honeymoon Villa with a view of the pool" },
        { src: i.roomHoneymoonDinner, alt: "A candle-light dinner for two beside the villa pool" },
        { src: i.roomHoneymoonAerial, alt: "Aerial view of the Honeymoon Villa and its pool among the trees" },
      ],
    },
  ],
};
