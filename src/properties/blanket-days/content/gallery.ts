import { daysImg as i } from "../images";
import { daysGalleryPhotos } from "../images/gallery-photos";
import type { GalleryContent } from "../../_core/types";

type Item = GalleryContent["items"][number];

// Mixes the categories so the "All" view does not show one long run of the same kind of photo.
function interleave(items: Item[]): Item[] {
  const groups = new Map<string, Item[]>();
  for (const it of items) groups.set(it.category, [...(groups.get(it.category) ?? []), it]);
  const lists = [...groups.values()];
  const out: Item[] = [];
  for (let n = 0; lists.some((l) => n < l.length); n++) for (const l of lists) if (n < l.length) out.push(l[n]);
  return out;
}

const resort = "The resort";
const rooms = "Rooms";
const dining = "Dining";
const wellness = "Wellness";
const adventure = "Activities";
const nature = "Nature";

export const gallery: GalleryContent = {
  seo: {
    title: "Gallery | Blanket Days Resort & Spa, Thekkady",
    description: "Photos of Blanket Days Resort & Spa in Thekkady: cottages, tree houses, the pool, dining, wellness, activities and the forest around it.",
  },
  banner: {
    eyebrow: "Gallery",
    title: "A look around Blanket Days",
    image: { src: i.exteriorNight, alt: "Blanket Days at dusk with the resort lights glowing in the valley" },
  },
  categories: [resort, rooms, dining, wellness, adventure, nature],
  items: interleave([
    { category: resort, image: { src: i.stayDaysAerial, alt: "Aerial view of the resort among the forest canopy" } },
    { category: resort, image: { src: i.exteriorPool, alt: "The pool and thatched roofs seen from above" } },
    { category: resort, image: { src: i.exteriorCottages, alt: "Cottages set into the forest from above" } },
    { category: resort, image: { src: i.exteriorMist, alt: "The resort among misty green hills" } },
    { category: resort, image: { src: i.daysHeroDusk, alt: "The resort at dusk with its lights on" } },
    { category: resort, image: { src: i.facilityHilltopView, alt: "Guests on the hilltop deck" } },
    { category: resort, image: { src: i.facilityPoolKids, alt: "Families in the infinity pool" } },
    { category: resort, image: { src: i.facilityPoolAerial, alt: "The pool from above" } },
    { category: resort, image: { src: i.daysParradice, alt: "Parra-dice tea hut at Mottakunnu" } },
    { category: resort, image: { src: i.daysPicnicFamily, alt: "A family picnic on the hillside" } },
    { category: rooms, image: { src: i.roomElettariaBedroom, alt: "Blanket Elettaria bedroom" } },
    { category: rooms, image: { src: i.roomElettariaBalcony, alt: "Blanket Elettaria balcony" } },
    { category: rooms, image: { src: i.roomPavilionBedroom, alt: "Blanket Pavilion bedroom" } },
    { category: rooms, image: { src: i.roomPavilionJacuzzi, alt: "Blanket Pavilion jacuzzi" } },
    { category: rooms, image: { src: i.stayDaysNest, alt: "Blanket Nest tree house" } },
    { category: rooms, image: { src: i.roomNestBedroom, alt: "Blanket Nest bedroom" } },
    { category: rooms, image: { src: i.roomNestNight, alt: "Blanket Nest at night" } },
    { category: rooms, image: { src: i.daysHoneymoonPool, alt: "Honeymoon Villa private pool" } },
    { category: rooms, image: { src: i.roomHoneymoonDinner, alt: "Candle-light dinner by the villa pool" } },
    { category: dining, image: { src: i.diningHall, alt: "The Chamomile restaurant" } },
    { category: dining, image: { src: i.diningTerrace, alt: "The restaurant terrace" } },
    { category: dining, image: { src: i.diningCurry, alt: "A Kerala curry in a brass pot" } },
    { category: dining, image: { src: i.diningDrinks, alt: "Fresh fruit mocktails" } },
    { category: dining, image: { src: i.diningDessert, alt: "A plated dessert" } },
    { category: dining, image: { src: i.diningOven, alt: "The Oven pizza counter" } },
    { category: dining, image: { src: i.diningCandleGazebo, alt: "A candle-light dinner in the gazebo" } },
    { category: wellness, image: { src: i.wellnessTreatment, alt: "An Ayurveda treatment on the terrace" } },
    { category: wellness, image: { src: i.wellnessTreatment2, alt: "A therapist at the spa" } },
    { category: wellness, image: { src: i.daysAyurvedaRoom, alt: "A treatment room at Thulasi spa" } },
    { category: wellness, image: { src: i.wellnessYogaDeck, alt: "Yoga on the deck" } },
    { category: wellness, image: { src: i.daysYogaTrianglePose, alt: "A guest in triangle pose" } },
    { category: adventure, image: { src: i.activityRopeHigh, alt: "A guest on the high ropes" } },
    { category: adventure, image: { src: i.daysRopeBridge, alt: "The Burma bridge" } },
    { category: adventure, image: { src: i.daysZipline, alt: "The zip line" } },
    { category: adventure, image: { src: i.daysArchery, alt: "Archery on the lawn" } },
    { category: adventure, image: { src: i.activityCycling2, alt: "Guests cycling" } },
    { category: adventure, image: { src: i.facilityKidsSwing, alt: "A child on a swing in the kids’ park" } },
    { category: adventure, image: { src: i.activityKidsAerial, alt: "The kids’ park from above" } },
    { category: nature, image: { src: i.daysNatureTreeFrog, alt: "A tree frog" } },
    { category: nature, image: { src: i.daysNatureMinivet, alt: "A scarlet minivet" } },
    { category: nature, image: { src: i.daysNatureSpider, alt: "A spider on the nature walk" } },
    { category: nature, image: { src: i.daysNatureWalkAerial, alt: "A nature walk in the forest" } },
    { category: nature, image: { src: i.daysSpiceWalkGuide, alt: "A spice plantation walk with a guide" } },
    { category: nature, image: { src: i.daysPepperPicking, alt: "Picking fresh black pepper" } },
    // Every other photo of the resort from the photo library, shown at gallery size.
    ...daysGalleryPhotos.map(({ category, src, alt }) => ({ category, image: { src, alt } })),
  ]),
};
