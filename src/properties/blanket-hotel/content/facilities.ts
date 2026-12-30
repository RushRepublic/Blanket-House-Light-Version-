import { hotelImg as i } from "../images";
import type { FacilitiesContent } from "../../_core/types";

export const facilities: FacilitiesContent = {
  seo: {
    title: "Facilities | Swimming Pool, Spa & Gym | Blanket Hotel & Spa, Munnar",
    description: "Infinity pool, Thulasi Ayurveda Spa, gym, mountain garden with waterfalls, recreation centre, Wi-Fi and doctor on call at Blanket Hotel & Spa, Munnar.",
  },
  banner: {
    eyebrow: "Facilities",
    title: "The art of relaxation",
    image: { src: i.pool33, alt: "The infinity pool seen from above, with the waterfall below" },
  },
  intro: "Wellness and indulgence go hand in hand here. Every facility is designed to help you slow down and reconnect with nature, from the pool and the garden to the spa and the recreation centre.",
  items: [
    { name: "Swimming pool", image: { src: i.pool34, alt: "A guest in the swimming pool beside the glass-fronted building" } },
    { name: "Thulasi Ayurveda Spa", image: { src: i.ayurveda41, alt: "A treatment table with a lamp and rose petals beside a large window" } },
    { name: "Mountain garden with waterfalls", image: { src: i.garden39, alt: "Green tea terraces on the hillside near the garden" } },
    { name: "Falls View restaurant", image: { src: i.fallsView18, alt: "The open-air restaurant above the green valley" } },
    { name: "Multi-cuisine restaurant", image: { src: i.restaurant25, alt: "The restaurant dining room with tall windows" } },
  ],
  details: [
    {
      title: "Mountain garden with waterfalls",
      paragraphs: [
        "The garden sits on the side of the cliff, among the tea gardens, facing the steep rock valley and the Attukad Falls. It is a haven for children with energy to spend, and the view from the top is breathtaking. Honeymooners can take a slow stroll and write a new chapter of their story.",
      ],
    },
    {
      title: "Swimming pool",
      paragraphs: [
        "Set against the backdrop of the Attukad Falls and wrapped in tea plantations, the pool looks like a painting by nature. Swim after a day of exploring, or just sit back and take in the quiet and the view.",
      ],
    },
    {
      title: "Thulasi Ayurveda Spa",
      paragraphs: [
        "Our in-house spa specialises in traditional massages that detoxify and rejuvenate, with packages to recharge you. See the Ayurveda page for treatments and rates.",
      ],
    },
    {
      title: "Gym",
      paragraphs: ["Keep up your routine on holiday in the in-house gym, which has modern fitness equipment."],
    },
    {
      title: "Camp fire point",
      paragraphs: ["Wrap up in a warm rug beside a fire with someone you love, and let the evening warm you."],
    },
    {
      title: "Recreation centre",
      paragraphs: ["Unwind with a game of foosball, chess, table tennis or billiards."],
    },
    {
      title: "Services",
      paragraphs: ["Free high-speed Wi-Fi for guests, a doctor on call 24x7 for medical emergencies and health consultations, and foreign exchange at good rates."],
      facts: ["Free Wi-Fi", "Doctor on call 24x7", "Foreign exchange"],
    },
  ],
};
