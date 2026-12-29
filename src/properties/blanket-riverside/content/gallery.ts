import { riversideImg as i } from "../images";
import { riversideGalleryPhotos } from "../images/gallery-photos";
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
const adventure = "Activities";
const nature = "Nature";

export const gallery: GalleryContent = {
  seo: {
    title: "Gallery | Blanket Riverside Resort & Spa, Munnar",
    description: "Photos of Blanket Riverside Resort & Spa in Munnar: the Muthirapuzha River, rooms and pool villas, Riverbabble dining, activities and the forest around it.",
  },
  banner: {
    eyebrow: "Gallery",
    title: "A look around Blanket Riverside",
    image: { src: i.resortLitNight, alt: "Blanket Riverside’s lit cottages above the weir on the river at night" },
  },
  categories: [resort, rooms, dining, adventure, nature],
  items: interleave([
    { category: resort, image: { src: i.resortDuskRiver, alt: "The resort and its riverside deck at dusk" } },
    { category: resort, image: { src: i.resortAerialRaft, alt: "The resort above the river with a bamboo raft crossing" } },
    { category: resort, image: { src: i.resortAerialDusk, alt: "The river and the lit resort at dusk" } },
    { category: resort, image: { src: i.resortFromRiver, alt: "The resort’s buildings above the weir" } },
    { category: resort, image: { src: i.resortAerialWeir, alt: "The resort and the weir from above" } },
    { category: resort, image: { src: i.resortHillsAerial, alt: "The hills and valley around the resort" } },
    { category: resort, image: { src: i.deckLanterns, alt: "The Riverside Deck with lanterns" } },
    { category: resort, image: { src: i.deckDusk, alt: "The riverside deck at dusk" } },
    { category: resort, image: { src: i.deckRiverView, alt: "The deck above the rocky stream bed" } },
    { category: resort, image: { src: i.picnicRiver, alt: "A picnic beside the river weir" } },
    { category: resort, image: { src: i.pondMist, alt: "The shaded pond" } },
    { category: resort, image: { src: i.gym, alt: "The fitness centre" } },
    { category: rooms, image: { src: i.roomGroveLiving, alt: "Riverside Grove Villa living area" } },
    { category: rooms, image: { src: i.roomGroveBedroom, alt: "Riverside Grove Villa bedroom" } },
    { category: rooms, image: { src: i.roomGroveWindow, alt: "A guest at a Grove Villa window" } },
    { category: rooms, image: { src: i.roomGroveBalcony, alt: "Grove Villa balcony view" } },
    { category: rooms, image: { src: i.roomCascadeSuite, alt: "Garden Cascade Villa suite" } },
    { category: rooms, image: { src: i.roomCascadeBedroom, alt: "Garden Cascade Villa bedroom" } },
    { category: rooms, image: { src: i.roomCascadeTub, alt: "Garden Cascade Villa bath with a valley view" } },
    { category: rooms, image: { src: i.roomCascadeExterior, alt: "Garden Cascade Villa among the trees" } },
    { category: rooms, image: { src: i.roomPoolInfinity, alt: "Riverside Pool Villa private pool" } },
    { category: rooms, image: { src: i.roomPoolFloat, alt: "A floating breakfast in a private pool" } },
    { category: rooms, image: { src: i.roomPoolSunset, alt: "A Pool Villa pool at sunset" } },
    { category: rooms, image: { src: i.roomPoolLiving, alt: "Riverside Pool Villa living room" } },
    { category: dining, image: { src: i.diningHall, alt: "Riverbabble restaurant" } },
    { category: dining, image: { src: i.diningFamily, alt: "A family dining at Riverbabble" } },
    { category: dining, image: { src: i.diningInterior, alt: "Riverbabble’s indoor hall" } },
    { category: dining, image: { src: i.candleRiver, alt: "A candle-light dinner above the river" } },
    { category: dining, image: { src: i.candlePoolside, alt: "A candle-light dinner by the pool" } },
    { category: dining, image: { src: i.candleDeck, alt: "A candle-light dinner on the restaurant deck" } },
    { category: adventure, image: { src: i.activityKadathu, alt: "Bamboo rafting (Kadathu)" } },
    { category: adventure, image: { src: i.activityHorse, alt: "Horse riding beside the river" } },
    { category: adventure, image: { src: i.activityCycling, alt: "Cycling" } },
    { category: adventure, image: { src: i.activityArchery, alt: "Archery" } },
    { category: adventure, image: { src: i.activityCampfire, alt: "The campfire at night" } },
    { category: adventure, image: { src: i.activityCooking, alt: "A cooking demonstration" } },
    { category: adventure, image: { src: i.activityAttire, alt: "The Kerala attire experience" } },
    { category: adventure, image: { src: i.activityKolam, alt: "Drawing a kolam" } },
    { category: adventure, image: { src: i.activityTea, alt: "A tea tasting session" } },
    { category: adventure, image: { src: i.ropeBurmaBridge, alt: "The Burma bridge on the rope course" } },
    { category: adventure, image: { src: i.ropeSwingWalk, alt: "The swing walk on the rope course" } },
    { category: nature, image: { src: i.activityNatureBamboo, alt: "A walk through the bamboo forest" } },
    { category: nature, image: { src: i.activitySpiceWalk, alt: "A spice plantation walk" } },
    { category: nature, image: { src: i.activitySpiceWalkAerial, alt: "A spice plantation track from above" } },
    { category: nature, image: { src: i.activityWatchtower, alt: "The forest watch tower" } },
    { category: nature, image: { src: i.activityWatchtowerView, alt: "A misty valley from the watch tower" } },
    // Every other photo of the resort from the photo library, shown at gallery size.
    ...riversideGalleryPhotos.map(({ category, src, alt }) => ({ category, image: { src, alt } })),
  ]),
};
