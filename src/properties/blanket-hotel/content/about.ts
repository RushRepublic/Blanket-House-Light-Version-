import { hotelImg as i } from "../images";
import type { AboutContent } from "../../_core/types";

export const about: AboutContent = {
  seo: {
    title: "About Us | Blanket Hotel & Spa, Munnar",
    description: "Blanket Hotel & Spa sits beside the Attukad Waterfalls in Pallivasal, Munnar: a luxury resort that blends comfort, eco-friendly design and the beauty of the tea hills.",
  },
  banner: {
    eyebrow: "About us",
    title: "Where nature and luxury blend in perfect harmony",
    image: { src: i.exterior41, alt: "Blanket Hotel & Spa wrapped in mist above the tea gardens" },
  },
  paragraphs: [
    "Blanket Hotel & Spa is a luxury resort in the heart of Munnar, in Pallivasal beside the Attukad Waterfalls. Designed to harmonise with its surroundings, it is a sanctuary where every detail has been crafted for comfort and eco-friendliness.",
    "Whether you are planning a romantic honeymoon or a rejuvenating getaway, our team offers personalised service and an idyllic place to unwind. The best time to experience Munnar is from December to February.",
  ],
  sections: [
    {
      title: "On the banks of the Attukad Waterfalls",
      body: "Our resort sits beside the Attukad Waterfalls and blends into its surroundings. The main occupation in Attukad is the tea plantations that cover the hills. The falls, the winding river and the green tea estates together make an escape for city dwellers and a romantic setting for newlyweds.",
      image: { src: i.exterior9, alt: "The hotel beside the Attukad Waterfalls, with mist in the valley" },
    },
    {
      title: "Our vision and mission",
      body: "We hold ourselves to the highest quality standards, so that guests and team members alike have the best experience. Our goal is to grow into a distinguished group of luxury hotels in the most pristine natural settings, a home away from home for our guests.",
      image: { src: i.exterior4, alt: "The hotel and its car park beside the waterfall river, seen from above" },
    },
    {
      title: "Part of the community",
      body: "Promoted by Cliff Valley Properties Pvt. Ltd., we aim to help the local community grow. Many of our experiences, from village walks to handmade paper workshops, are created with the villages around us, so staying here supports local artisans and livelihoods.",
      image: { src: i.exterior40, alt: "Tea slopes and the river valley around the hotel" },
    },
    {
      title: "Your feedback matters",
      body: "We think of our guests as akin to divine entities, and that inspires our team to keep standards high in everything we do. Please share your suggestions with us at gm@blanketmunnar.com.",
      image: { src: i.garden39, alt: "Green tea terraces on the hillside near the hotel" },
    },
  ],
  why: [
    { title: "Waterfall views", body: "Suites and balconies that look onto the Attukad Waterfalls, the river and the valley." },
    { title: "Ayurveda and wellness", body: "Thulasi Ayurveda, yoga and meditation, and an infinity pool in the mountain air." },
    { title: "Multi-cuisine dining", body: "A multi-cuisine restaurant, an open Falls View restaurant and 24-hour room dining." },
    { title: "Curated experiences", body: "Nature walks, trekking, tea tasting and heritage walks, with our in-house naturalist." },
    { title: "Warm, personal service", body: "A team that looks after honeymooners and families as guests of the house." },
    { title: "Close to Munnar’s sights", body: "Eravikulam National Park, Mattupetty Dam and the tea museum are a short drive away." },
  ],
};
