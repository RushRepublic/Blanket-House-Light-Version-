import type { StaticImageData } from "next/image";
import { img } from "./images";

// DRAFT CONTENT. These are real places around each destination (not resort activities), with short,
// deliberately general descriptions and no distances or opening times. The client should confirm
// the list, add driving times from each resort and supply a real photograph of each place: the
// photos below are the closest landscape shots already in the project and do NOT show the named
// places themselves.

export type Attraction = {
  name: string;
  tag: string;
  text: string;
  image: StaticImageData;
  alt: string;
};

export type AttractionPlace = "munnar" | "thekkady";

export const attractionPlaces: { id: AttractionPlace; label: string; intro: string }[] = [
  { id: "munnar", label: "Munnar", intro: "Tea hills, high viewpoints, waterfalls and mountain parks, all within an easy drive of the resorts." },
  { id: "thekkady", label: "Thekkady", intro: "Forest reserves, spice country and high viewpoints, close to the edge of the Periyar wilderness." },
];

export const attractions: Record<AttractionPlace, Attraction[]> = {
  munnar: [
    {
      name: "Eravikulam National Park",
      tag: "National park",
      text: "High-range grassland and shola forest, home to the Nilgiri tahr, with sweeping views across the Western Ghats.",
      image: img.expBgMountainMist,
      alt: "Cloud-covered peaks of the high range above Munnar",
    },
    {
      name: "Attukal Waterfalls",
      tag: "Waterfall",
      text: "A cascade tumbling through tea slopes and forest on the way towards Pallivasal, loveliest just after the monsoon.",
      image: img.landHills,
      alt: "Waterfalls tumbling through a misty tea valley near Munnar",
    },
    {
      name: "Top Station",
      tag: "Viewpoint",
      text: "At around 1,700 metres, one of the highest points on the Munnar road, looking out across the Tamil Nadu plains.",
      image: img.mViewpointUmbrella,
      alt: "A couple at a misty viewpoint above the valley",
    },
    {
      name: "Kolukkumalai Tea Estate",
      tag: "Tea estate",
      text: "Among the highest tea estates anywhere, reached by jeep along a rough hill track and known for its sunrise views.",
      image: img.journalTeaHills,
      alt: "Tea estates folding across the hills of Munnar",
    },
  ],
  thekkady: [
    {
      name: "Periyar Tiger Reserve and Lake",
      tag: "Wildlife reserve",
      text: "Boat rides and guided walks around Periyar Lake, with elephants, bison and birds along the shoreline.",
      image: img.landForest,
      alt: "A forested valley with the hills beyond in Thekkady",
    },
    {
      name: "Kumily spice plantations",
      tag: "Spice gardens",
      text: "Gardens of cardamom, pepper and clove around Kumily, open for guided visits and a taste of fresh spice.",
      image: img.expFoodSpiceGarden,
      alt: "Pepper vines growing in a spice garden",
    },
    {
      name: "Ramakkalmedu",
      tag: "Viewpoint",
      text: "A windswept hilltop with long views across to Tamil Nadu, a favourite for sunrise and a cool breeze.",
      image: img.expBgMountainMist,
      alt: "Misty mountain ridges at the edge of the Western Ghats",
    },
    {
      name: "Vandanmedu hills",
      tag: "Hill country",
      text: "Rolling cardamom and tea country a short drive from Thekkady, quiet and cool, with plenty of places to stop and look.",
      image: img.journalTeaHills,
      alt: "Green plantation hills folding into the distance",
    },
  ],
};
