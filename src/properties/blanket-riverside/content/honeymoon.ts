import { riversideImg as i } from "../images";
import type { ThemeContent } from "../../_core/types";
import hmDinner from "../images/themes/hm-dinner.jpg";
import hmFloating from "../images/themes/hm-floating.jpg";
import hmBed from "../images/themes/hm-bed.jpg";
import hmWine from "../images/themes/hm-wine.jpg";
import hmCake from "../images/themes/hm-cake.jpg";
import hmPhoto from "../images/themes/hm-photo.jpg";
import hmFlowers from "../images/themes/hm-flowers.jpg";
import hmPicnic from "../images/themes/hm-picnic.jpg";
import hmRooms from "../images/themes/hm-rooms.jpg";

export const honeymoon: ThemeContent = {
  seo: {
    title: "Honeymoon Resort in Munnar | Blanket Riverside Resort & Spa",
    description: "A honeymoon by the river in Munnar: candlelight dinner on the riverbank, floating breakfast in your private pool villa, floral bed decoration, red wine on arrival and a couples’ photography session.",
  },
  banner: { eyebrow: "Honeymoon", title: "For two, by the river", image: { src: i.candleRiver, alt: "A candlelit table for two on the river bank at Blanket Riverside" } },
  intro: "Between quiet water and open sky, time slows down for two. Mornings arrive soft and silver, and evenings gather in candlelight and calm. Blanket Riverside is not just a stay. It is where love learns to breathe again.",
  sections: [
    {
      title: "Exclusive experiences for two",
      items: [
        { name: "Candlelight dinner by the river", note: "A table for two, right on the riverbank, beneath a decorated arch and wrapped in soft lights and floral charm. As the water whispers nearby and candles shimmer against the night, savour a private, chef-curated menu made just for you.", image: { src: hmDinner, alt: "A candlelight dinner for two on the river bank" } },
        { name: "Floating breakfast", note: "A private breakfast served on a floating tray in your pool, an unhurried way to begin the day. Available exclusively for our Private Pool Villas.", image: { src: hmFloating, alt: "A floating breakfast tray in a private pool" } },
      ],
    },
    {
      title: "Honeymoon packages",
      blurb: "Your honeymoon should feel peaceful and easy. We make sure you have the privacy and comfort to enjoy your time together, with everything arranged with care.",
      items: [
        { name: "Decorated bed with floral arrangements", image: { src: hmBed, alt: "A bed decorated with flowers" } },
        { name: "Red wine on arrival", image: { src: hmWine, alt: "Red wine on arrival" } },
        { name: "Custom celebration cake", image: { src: hmCake, alt: "A celebration cake" } },
        { name: "Couple photography session", note: "Have your special moments professionally captured by our team.", image: { src: hmPhoto, alt: "A couple photographed by the river" } },
        { name: "Handpicked bouquet of fresh flowers", image: { src: hmFlowers, alt: "A bouquet of fresh flowers" } },
        { name: "Picnic", image: { src: hmPicnic, alt: "A riverside picnic for two" } },
      ],
    },
    {
      title: "Rooms that suit couples",
      blurb: "Choose a space made for two. River-view suites offer calm and quiet, while private pool villas give couples complete seclusion and ease.",
      items: [{ name: "River-view suites and private pool villas", image: { src: hmRooms, alt: "A room for couples at Blanket Riverside" } }],
      link: { label: "View rooms", page: "rooms" },
    },
  ],
  closing: { title: "Plan your riverside escape", body: "Tell us how you would like to spend your days and we will help you shape them. Whether it is your honeymoon or a short getaway, it begins here." },
};
