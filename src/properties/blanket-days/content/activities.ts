import { daysImg as i } from "../images";
import type { ActivitiesContent } from "../../_core/types";

export const activities: ActivitiesContent = {
  seo: {
    title: "Activities | Blanket Days Resort & Spa, Thekkady",
    description: "Rope courses, zip line, archery, cycling, nature walks, bird watching and indoor games at Blanket Days Resort & Spa in Thekkady, Kerala.",
  },
  banner: {
    eyebrow: "Activities",
    title: "Adventure and play, forest style",
    image: { src: i.activityRopeHigh, alt: "A guest high on the rope course among the trees" },
  },
  intro: "Whether you want a thrill on the ropes, a slow walk among the trees or a quiet game indoors, there is something for every age at Blanket Days.",
  groups: [
    {
      title: "Adventure rope activities",
      blurb: "High ropes, bridges and nets among the treetops, with a harness and a guide on every course.",
      items: [
        { name: "Burma bridge", note: "A wobbly rope-and-plank crossing that tests your balance and your nerve.", image: { src: i.daysRopeBridge, alt: "Guests crossing the Burma bridge on the rope course" } },
        { name: "Canopy walk", note: "Walk the rope course high among the trees, with a harness and a guide.", image: { src: i.daysRopeCanopyWalk, alt: "A guest walking the rope canopy course among the trees" } },
        { name: "Rope bridge", note: "Cross a swaying rope bridge with wooden steps, a favourite for all ages.", image: { src: i.activityRopeBridge2, alt: "A guest crossing a rope bridge with wooden steps" } },
        { name: "Harness course", note: "Clip in and take on the high ropes with a guide beside you.", image: { src: i.activityRopeHarness, alt: "A guest in a harness on the high ropes" } },
      ],
      also: ["Cargo net", "Snake path", "Grip hop", "Single rope walking", "Earthquake", "I step", "Swing walk", "Net climbing", "Land walk"],
    },
    {
      title: "Outdoor activities",
      blurb: "Zip line, archery, cycling and a kids’ park, all on the resort grounds.",
      items: [
        { name: "Zip line", note: "Glide across the resort grounds, high above the greenery.", image: { src: i.daysZipline, alt: "A guest on the resort zip line" } },
        { name: "Archery", note: "Try your aim at the archery range on the lawn, with a coach to help.", image: { src: i.daysArchery, alt: "An archery target on the lawn" } },
        { name: "Air gun shooting", note: "Take a few shots at the target range, supervised and safe for beginners.", image: { src: i.daysAirgunShooting, alt: "Guests trying air gun shooting" } },
        { name: "Cycling", note: "Pedal along quiet forest trails and through the estate at your own pace.", image: { src: i.daysCycling, alt: "Guests cycling along a forest trail" } },
        { name: "Kids’ play area", note: "A slide, swings and open space for children to burn off energy.", image: { src: i.daysKidsSlide, alt: "Children on the slide in the kids’ park" } },
        { name: "Outdoor gym", note: "Stretch and work out in the fresh air, among the trees.", image: { src: i.daysOutdoorGym, alt: "Guests using the outdoor gym among the trees" } },
      ],
      also: ["Trampoline"],
    },
    {
      title: "Indoor activities",
      blurb: "Billiards, table tennis and an art corner for slower, quieter afternoons.",
      items: [
        { name: "Billiards", note: "A full-size table in the games room for a relaxed match after dinner.", image: { src: i.daysIndoorGames, alt: "The billiards table in the games room" } },
        { name: "Table tennis", note: "A quick game for the whole family on a rainy afternoon.", image: { src: i.daysTableTennis, alt: "A guest playing table tennis" } },
        { name: "Art corner", note: "Pick up a brush at an easel and paint the view, or whatever you like.", image: { src: i.daysArtCorner, alt: "A guest painting at an easel in the art corner" } },
      ],
      also: ["Soccer board", "Carroms", "Chess", "Board games"],
    },
    {
      title: "Nature and experiences",
      blurb: "Guided walks, birds, frogs by night, spice gardens and a campfire to end the day.",
      items: [
        { name: "Nature walk", note: "A gentle walk through the forest, with time to stop and look around.", image: { src: i.daysNatureWalkAerial, alt: "A nature walk winding through the forest" } },
        { name: "Bird watching", note: "Look for forest birds at sunrise and sunset with someone who knows them.", image: { src: i.daysNatureMinivet, alt: "A scarlet minivet perched on a branch" } },
        { name: "Herping tour", note: "A guided evening walk to find frogs, lizards and other small creatures.", image: { src: i.daysNatureTreeFrog, alt: "A tree frog found on a night herping tour" } },
        { name: "Spice plantation walk", note: "Walk the spice gardens and see pepper, cardamom and cloves growing.", image: { src: i.daysSpiceWalkGuest, alt: "A guest on the spice plantation walk" } },
        { name: "Cooking demonstration", note: "Watch the chefs pick fresh spices and cook a local dish.", image: { src: i.daysSpiceChefPepper, alt: "A chef picking fresh pepper in the spice garden" } },
        { name: "Campfire", note: "End the day around a fire under the stars.", image: { src: i.daysCampfireNight, alt: "A campfire glowing at night" } },
      ],
      also: ["Arts and crafts", "Fishing", "Chocolate making"],
    },
  ],
};
