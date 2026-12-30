import { hotelImg as i } from "../images";
import type { ActivitiesContent } from "../../_core/types";

export const activities: ActivitiesContent = {
  seo: {
    title: "Experiences & Activities | Blanket Hotel & Spa, Munnar",
    description: "Nature walks to Attukad Waterfalls, village visits, trekking, tea experiences, yoga, cultural performances and more at Blanket Hotel & Spa, Munnar.",
  },
  banner: {
    eyebrow: "Experiences",
    title: "Munnar awaits",
    image: { src: i.exterior40, alt: "Tea slopes and the river valley below the hotel" },
  },
  intro: "Every experience gives back. Each one is created with the villages around us, so staying here supports local artisans, sustains traditional livelihoods and keeps age-old Munnar skills alive.",
  groups: [
    {
      title: "Walks, treks & nature",
      blurb: "Guided by our in-house naturalist, through tea gardens, villages and hills.",
      items: [
        {
          name: "Trek to the Attukad Waterfalls",
          note: "Walk with our naturalist through the tea plantations to the falls, passing tea pluckers at work. Entering the falls or the river is dangerous because of strong undercurrents. INR 2,000 per person.",
          image: { src: i.exterior2, alt: "The Attukad Waterfalls running down through the green valley, seen from above" },
        },
        {
          name: "Attukad village visit",
          note: "A guided walk through the Pallivasal tea estate, 2 km from the hotel: estate homes, tea pluckers, the old tea shop and the village temples and church, with a cup of tea at the local canteen.",
          image: { src: i.exterior40, alt: "Tea slopes and a river valley near the village" },
        },
        {
          name: "Bird watching",
          note: "The area around the hotel is home to about 40 species of birds and 30 species of butterflies. INR 2,000 per person.",
          image: { src: i.exterior8, alt: "The green forested valley around the hotel" },
        },
        {
          name: "Chokramudi trek",
          note: "A moderate-to-challenging trek through shola forest and steep grassland to 360-degree views and Anamudi. Best from October to March; we help arrange permits.",
          image: { src: i.exterior36, alt: "A tea-covered hillside above the valley" },
        },
      ],
      also: ["Letchmi Hills trek (2–3 hours, suitable for beginners)", "Cycling on the trails near the hotel (INR 2,000 per person)"],
    },
    {
      title: "Culture & local life",
      blurb: "Heritage, tea and craft, with the people who make Munnar what it is.",
      items: [
        {
          name: "Romantic dinner at the river view restaurant",
          note: "A candle-light dinner under the night sky, with soft ghazals playing, to mark a moment you will want to remember.",
          image: { src: i.fallsView12, alt: "The Falls View terrace beside the rail, looking out over the valley" },
        },
        {
          name: "Yoga & meditation",
          note: "A morning session with our in-house yoga instructor, surrounded by misty hills.",
          image: { src: i.garden31, alt: "A lantern-lit walkway in the misty garden" },
        },
      ],
      also: [
        "Make Your Own Tea at the Manale estate and Lockhart factory",
        "Munnar heritage walk (half day, 12 landmarks)",
        "Srishti visit with handmade paper and natural dyeing workshops",
        "Classical dance (Kuchipudi or Mohiniyattam) on request, extra charge",
        "Dress like a Keralite bride and groom",
        "Chef’s Corner and chocolate making for children",
      ],
    },
  ],
};
