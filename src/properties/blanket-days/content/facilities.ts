import { daysImg as i } from "../images";
import type { FacilitiesContent } from "../../_core/types";

export const facilities: FacilitiesContent = {
  seo: {
    title: "Facilities | Blanket Days Resort & Spa, Thekkady",
    description: "Infinity pool, Ayurveda spa, yoga deck, hilltop viewpoint, kids’ park and more at Blanket Days Resort & Spa in Thekkady.",
  },
  plainHeading: true,
  banner: {
    eyebrow: "Facilities",
    title: "Everything for a slow, easy stay",
    image: { src: i.facilityPoolAerial, alt: "Aerial view of the Blanket Days pool set among green terraces" },
  },
  intro: "From the pool to the hilltop viewpoint, the resort is laid out so a day can be as busy or as unhurried as you like.",
  items: [
    { name: "Swimming pool & kids’ pool", image: { src: i.facilityPoolKids, alt: "Families playing in the pool with the hills behind" } },
    { name: "Exclusive viewpoint at Mottakunnu", image: { src: i.facilityHilltopView, alt: "Guests on the hilltop viewing deck above the valley" } },
    { name: "Ayurveda spa", image: { src: i.daysAyurvedaRoom, alt: "A treatment room at the Thulasi Ayurveda spa" } },
    { name: "Yoga", image: { src: i.daysYogaPranayama, alt: "Guests practising pranayama on the yoga deck" } },
    { name: "Kids’ park", image: { src: i.facilityKidsPark, alt: "Children playing on swings and a seesaw in the kids’ park" } },
    { name: "Open gym", image: { src: i.daysOutdoorGym, alt: "The open-air gym among the trees" } },
    { name: "Dine under the stars", image: { src: i.daysCandleDinnerPoolDeck, alt: "A candle-light dinner on the pool deck" } },
    { name: "Parra-dice at Mottakunnu", image: { src: i.daysParradice, alt: "The Parra-dice tea hut and lawn at Mottakunnu" } },
    { name: "Bonfire & campfire", image: { src: i.daysCampfireNight, alt: "A campfire glowing at night" } },
    { name: "Picnics", image: { src: i.daysPicnicFamily, alt: "A family enjoying a picnic on a green hillside" } },
  ],
};
