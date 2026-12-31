import { riversideImg as i } from "../images";
import type { ThemeContent } from "../../_core/types";
import familyFishing from "../images/themes/family-fishing.jpg";
import familyPicnic from "../images/themes/family-picnic.jpg";
import familyFeedingFish from "../images/themes/family-feeding-fish.jpg";
import familyKadathu from "../images/themes/family-kadathu.jpg";
import familyCampfire from "../images/themes/family-campfire.jpg";
import familyAmphitheatre from "../images/themes/family-amphitheatre.jpg";
import kidsChocolate from "../images/themes/kids-chocolate.jpg";
import kidsElectric from "../images/themes/kids-electric.jpg";
import kidsPlayroom from "../images/themes/kids-playroom.jpg";
import kidsPark from "../images/themes/kids-park.jpg";
import kidsIndoor from "../images/themes/kids-indoor.jpg";
import kidsOutdoor from "../images/themes/kids-outdoor.jpg";
import famAttire from "../images/themes/fam-attire.jpg";
import famCooking from "../images/themes/fam-cooking.jpg";
import famKolam from "../images/themes/fam-kolam.jpg";
import natCycling from "../images/themes/nat-cycling.jpg";
import natSpice from "../images/themes/nat-spice.jpg";
import natBirds from "../images/themes/nat-birds.jpg";
import natHorse from "../images/themes/nat-horse.jpg";
import natBamboo from "../images/themes/nat-bamboo.jpg";
import natTreehouse from "../images/themes/nat-treehouse.jpg";
import natWatchtower from "../images/themes/nat-watchtower.jpg";

export const family: ThemeContent = {
  seo: {
    title: "Family Resort in Munnar | Blanket Riverside Resort & Spa",
    description: "A family holiday by the Muthirapuzha River in Munnar: riverside picnics, bamboo rafting, kids’ chocolate making, a playroom, campfires and spice plantation visits at Blanket Riverside.",
  },
  banner: { eyebrow: "Family getaways", title: "Family getaways at Blanket Riverside", image: { src: i.picnicRiver, alt: "A family picnic beside the river at Blanket Riverside" } },
  intro: "Because family time deserves its own space. Blanket Riverside is made for families who want to pause, reconnect and share simple moments together. Days move at an easy pace: there is room to explore, space to relax, and activities that everyone can enjoy.",
  sections: [
    {
      title: "Moments worth sharing",
      blurb: "Whether it is an outdoor activity or a calm evening by the river, there is something for everyone.",
      items: [
        { name: "Fishing", image: { src: familyFishing, alt: "Fishing by the river" } },
        { name: "Riverside picnics", image: { src: familyPicnic, alt: "A picnic on the river bank" } },
        { name: "Feeding fish", image: { src: familyFeedingFish, alt: "Feeding fish by the river" } },
        { name: "Kadathu", note: "Bamboo rafting across the river. Available only from October to May and paused during the monsoon months.", image: { src: familyKadathu, alt: "A bamboo raft on the river" } },
        { name: "Campfire with music", image: { src: familyCampfire, alt: "A campfire with music in the evening" } },
        { name: "Amphitheatre programs", image: { src: familyAmphitheatre, alt: "An evening programme at the amphitheatre" } },
      ],
    },
    {
      title: "For the little explorers",
      blurb: "Children have their own corner of fun. From food to play, everything is arranged to keep them engaged and safe.",
      items: [
        { name: "Chocolate-making", note: "With cartoon-shaped moulds.", image: { src: kidsChocolate, alt: "Children making chocolate" } },
        { name: "Electric car and bike rides", note: "For children up to 8 years.", image: { src: kidsElectric, alt: "A child on an electric car" } },
        { name: "Kids playroom", image: { src: kidsPlayroom, alt: "The kids’ playroom" } },
        { name: "Children’s park", image: { src: kidsPark, alt: "The children’s park" } },
        { name: "Indoor games", note: "Carrom, billiards and board games.", image: { src: kidsIndoor, alt: "Indoor games" } },
        { name: "Outdoor games", note: "Cricket, badminton and archery.", image: { src: kidsOutdoor, alt: "Outdoor games on the lawn" } },
      ],
    },
    {
      title: "Cultural & creative experiences",
      blurb: "Families can take part in activities that connect them to the place and to each other.",
      items: [
        { name: "Kerala attire experience", note: "Wear traditional clothes and take photos.", image: { src: famAttire, alt: "Guests in traditional Kerala clothes" } },
        { name: "Cooking demonstration", note: "Learn to prepare Kerala dishes with our chefs, using spices handpicked from the resort’s spice plantations.", image: { src: famCooking, alt: "A Kerala cooking demonstration" } },
        { name: "Kolam drawing", note: "Learn traditional floor art and create your own simple patterns.", image: { src: famKolam, alt: "Kolam floor art" } },
      ],
    },
    {
      title: "Nature & exploration",
      items: [
        { name: "Nature walk, cycling and trekking", image: { src: natCycling, alt: "Cycling and trekking near the resort" } },
        { name: "Spice plantation visit", image: { src: natSpice, alt: "A walk through the spice plantation" } },
        { name: "Bird watching", image: { src: natBirds, alt: "Bird watching in Munnar" } },
        { name: "Horse riding", image: { src: natHorse, alt: "A horse riding trail" } },
        { name: "Bamboo forest exploration", image: { src: natBamboo, alt: "A walk in the bamboo forest" } },
        { name: "Tree house visit", image: { src: natTreehouse, alt: "The tree house" } },
        { name: "Watch tower and rope adventure zone", image: { src: natWatchtower, alt: "The watch tower and rope adventure zone" } },
      ],
    },
    {
      title: "Family-friendly facilities",
      blurb: "The resort is equipped to make travel and movement easy for every family member.",
      items: [],
      list: [
        "Kids’ menu with balanced meals designed for younger guests.",
        "Airport pick-up from Cochin International Airport and Coimbatore Airport (chargeable).",
        "Curated itineraries for families that blend sightseeing with in-house experiences, so you can explore Munnar without worrying about planning or timing.",
      ],
    },
  ],
  closing: { title: "Plan your family getaway", body: "Tell us how long you would like to stay and we will help you plan it. From pick-up to picnic, your time together begins here." },
};
