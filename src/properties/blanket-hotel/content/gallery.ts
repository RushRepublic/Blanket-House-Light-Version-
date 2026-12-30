import { hotelImg as i } from "../images";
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

const resort = "The hotel";
const rooms = "Rooms";
const dining = "Dining";
const pool = "Pool & spa";
const nature = "Waterfalls & nature";

export const gallery: GalleryContent = {
  seo: {
    title: "Gallery | Blanket Hotel & Spa, Munnar",
    description: "Photos of Blanket Hotel & Spa in Munnar: the hotel above the Attukad Waterfalls, rooms and suites, the infinity pool, Ayurveda spa, restaurants and the tea hills.",
  },
  banner: {
    eyebrow: "Gallery",
    title: "A look around Blanket Hotel & Spa",
    image: { src: i.eveningView, alt: "Blanket Hotel & Spa at dusk among the tea hills and the waterfall", focus: "50% 85%" },
  },
  categories: [resort, rooms, dining, pool, nature],
  items: interleave([
    { category: resort, image: { src: i.exterior1, alt: "The hotel among misty forested hills" } },
    { category: resort, image: { src: i.exterior9, alt: "The hotel beside the waterfall with mist in the valley" } },
    { category: resort, image: { src: i.exterior36, alt: "The hotel on a tea-covered hillside" } },
    { category: resort, image: { src: i.exterior41, alt: "The hotel wrapped in mist" } },
    { category: resort, image: { src: i.exterior8, alt: "The hotel high on a green hillside" } },
    { category: resort, image: { src: i.exterior3, alt: "The hotel and the river from above" } },
    { category: resort, image: { src: i.exterior4, alt: "The hotel beside the waterfall river" } },
    { category: resort, image: { src: i.exterior7, alt: "The hotel in a misty valley" } },
    { category: rooms, image: { src: i.roomCamellia, alt: "A Camellia room" } },
    { category: rooms, image: { src: i.roomCamellia39, alt: "The Camellia bed and window seat" } },
    { category: rooms, image: { src: i.roomPremier, alt: "A Premier room" } },
    { category: rooms, image: { src: i.roomValleyClub, alt: "A Valley Club room" } },
    { category: rooms, image: { src: i.roomValleyClubJacuzzi, alt: "The Valley Club jacuzzi bathroom" } },
    { category: rooms, image: { src: i.roomHoneymoonPavilion, alt: "The Honeymoon Pavilion" } },
    { category: rooms, image: { src: i.roomHoneymoonPavilion2, alt: "The Honeymoon Pavilion balcony view" } },
    { category: rooms, image: { src: i.roomPresidential22, alt: "A Presidential Suite jacuzzi with a waterfall view" } },
    { category: rooms, image: { src: i.roomPresidentialLivingRoom, alt: "The Presidential Suite living room" } },
    { category: rooms, image: { src: i.roomPresidentialBedroom, alt: "The Presidential Suite bedroom" } },
    { category: rooms, image: { src: i.roomPresidentialJacuzzi, alt: "A couple on the Presidential Suite balcony" } },
    { category: dining, image: { src: i.restaurant24, alt: "The multi-cuisine restaurant" } },
    { category: dining, image: { src: i.restaurant27, alt: "The restaurant with a view of the hills" } },
    { category: dining, image: { src: i.fallsView12, alt: "Breakfast at the Falls View restaurant" } },
    { category: dining, image: { src: i.fallsView15, alt: "The Falls View restaurant among plants" } },
    { category: dining, image: { src: i.fallsView18, alt: "The Falls View restaurant over the valley" } },
    { category: dining, image: { src: i.fallsView14, alt: "The bar at the Falls View restaurant" } },
    { category: pool, image: { src: i.pool33, alt: "The infinity pool above the waterfall" } },
    { category: pool, image: { src: i.pool34, alt: "A guest in the swimming pool" } },
    { category: pool, image: { src: i.pool13, alt: "A guest relaxing on a lounger beside the pool" } },
    { category: pool, image: { src: i.pool30, alt: "The pool edge above the river" } },
    { category: pool, image: { src: i.pool26, alt: "A couple beside the infinity pool in the mist" } },
    { category: pool, image: { src: i.ayurveda41, alt: "A treatment table at Thulasi Ayurveda" } },
    { category: pool, image: { src: i.ayurveda40, alt: "The Thulasi Ayurveda reception" } },
    { category: nature, image: { src: i.exterior2, alt: "The Attukad Waterfalls from above" } },
    { category: nature, image: { src: i.exterior21, alt: "The falls running through a misty valley" } },
    { category: nature, image: { src: i.exterior40, alt: "Tea slopes and the river valley" } },
    { category: nature, image: { src: i.garden31, alt: "A lantern-lit walkway in the misty garden" } },
    { category: nature, image: { src: i.garden39, alt: "Tea terraces near the hotel" } },
    { category: nature, image: { src: i.pool28, alt: "A couple under an umbrella above the waterfall" } },

    { category: resort, image: { src: i.exterior10, alt: "The hotel above the waterfall river" } },
    { category: resort, image: { src: i.exterior11, alt: "The hotel among forest and tea terraces" } },
    { category: resort, image: { src: i.exterior37, alt: "The hotel and its pool beside the falls" } },
    { category: resort, image: { src: i.exterior5, alt: "The hotel beside the cascading river" } },
    { category: resort, image: { src: i.exterior6, alt: "The hotel in the valley with the river below" } },
    { category: dining, image: { src: i.fallsView17, alt: "The Falls View restaurant bar among plants" } },
    { category: dining, image: { src: i.fallsView20, alt: "A table at the Falls View restaurant" } },
    { category: dining, image: { src: i.fallsView21, alt: "The Falls View restaurant seen from the entrance" } },
    { category: dining, image: { src: i.restaurant26, alt: "Tables laid with red napkins in the restaurant" } },
    { category: pool, image: { src: i.pool24, alt: "A couple under an umbrella at the pool edge in the mist" } },
    { category: pool, image: { src: i.pool25, alt: "A couple beside the infinity pool" } },
    { category: pool, image: { src: i.pool35, alt: "A guest resting on a lounger beside the pool, seen from above" } },
    { category: nature, image: { src: i.garden29, alt: "The lantern-lit garden walkway in the mist" } },
    { category: nature, image: { src: i.garden30, alt: "The misty garden at dusk" } },
    { category: nature, image: { src: i.garden32, alt: "A guest on the garden walkway with an umbrella" } },
  ]),
};
