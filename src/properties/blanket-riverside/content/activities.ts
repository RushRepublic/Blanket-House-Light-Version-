import { riversideImg as i } from "../images";
import type { ActivitiesContent } from "../../_core/types";

export const activities: ActivitiesContent = {
  seo: {
    title: "Activities & Experiences | Blanket Riverside Resort Munnar",
    description: "Discover guided activities, cultural experiences and outdoor adventures at Blanket Riverside Resort & Spa, Munnar: bamboo rafting, nature walks, cycling, tea tasting and Kerala traditions.",
  },
  banner: {
    eyebrow: "Activities & experiences",
    title: "Life by the river comes with its own collection of moments",
    image: { src: i.activityKadathu, alt: "A bamboo raft carrying guests across the calm river below the resort" },
  },
  intro: "Munnar has a way of making even simple moments feel special. Whether you are stepping outdoors, trying a guided experience or spending time with your family, each part of the property opens up something new to enjoy: some calm, some lively, all memorable.",
  groups: [
    {
      title: "Outdoor explorations",
      blurb: "Fresh air, fresh views and fresh stories, closer to Munnar’s landscapes, flavours and natural life.",
      items: [
        { name: "Kadathu", note: "A traditional river crossing on bamboo boats, a gentle, nostalgic glide across calm waters near the resort.", image: { src: i.activityKadathu, alt: "A bamboo raft crossing the river near the resort" } },
        { name: "Nature walk", note: "Soft trails revealing native plants, birds and forest-side textures.", image: { src: i.activityNatureBamboo, alt: "Guests walking a path through a bamboo forest" } },
        { name: "Bamboo forest exploration", note: "A guided walk through dense bamboo clusters near the resort.", image: { src: i.activityNatureBamboo2, alt: "A tunnel of tall bamboo over a forest path" } },
        { name: "Spice plantation visit", note: "A guided walk through aromatic spice plantations, to learn how Munnar’s iconic spices are cultivated.", image: { src: i.activitySpiceWalk, alt: "Guests walking down a path between tall plants in the spice plantation" } },
        { name: "Cycling", note: "Smooth scenic routes along plantations and property edges.", image: { src: i.activityCycling, alt: "Two guests cycling along a path beside flowering plants" } },
        { name: "Horse riding", note: "A relaxed ride across open spaces and along the river surrounding the resort.", image: { src: i.activityHorse, alt: "A guest riding a horse on a stone path beside the river" } },
      ],
      also: ["Bird watching, guided by our naturalist", "Trekking on guided hillside trails"],
    },
    {
      title: "Culture, local life & experiences",
      blurb: "Learn, taste and try something local, from tea and spices to Kerala’s traditional dress and kitchen.",
      items: [
        { name: "Spice plantation visit", note: "See pepper vines, cardamom pockets and nutmeg trees up close, and learn how these flavours are woven into Kerala’s culinary identity.", image: { src: i.activitySpiceGroup, alt: "A guide showing three guests the plants of a spice plantation" } },
        { name: "Tea tasting session", note: "A guided tasting of locally grown teas, with the story of how tea culture took root in India during the British era.", image: { src: i.activityTea, alt: "A host explaining a tea tasting to two guests at a laid table" } },
        { name: "Kerala attire experience", note: "Drape yourself in a kasavu saree or the classic mundu with guided help, and end with a photo session against Munnar’s misty hills.", image: { src: i.activityAttire, alt: "A woman helping a guest drape a cream and gold kasavu saree" } },
        { name: "Kolam experience", note: "Learn to draw graceful kolam patterns in rice flour, and the rituals behind this timeless Kerala tradition.", image: { src: i.activityKolam, alt: "Guests drawing a colourful kolam pattern on the floor" } },
        { name: "Cooking demonstration", note: "Join our chefs for an authentic Kerala cooking session, with tips, stories and a tasting at the end.", image: { src: i.activityCooking, alt: "Chefs and guests at a cooking demonstration on the terrace" } },
        { name: "Mehendi art", note: "Intricate henna designs applied by hand, a favourite for couples and celebrations.", image: { src: i.activityMehendi, alt: "Henna being applied to a guest’s hand" } },
      ],
      also: ["Local hand-crafting workshops", "Village farm walk"],
    },
    {
      title: "Inside-the-resort magic spots",
      blurb: "Quiet corners and scenic spots that become part of your day without needing to go far.",
      items: [
        { name: "Watch tower", note: "A scenic point with layered views of valleys, hills and forest cover.", image: { src: i.activityWatchtower, alt: "A green watch tower rising above the trees with guests on its deck" } },
        { name: "Watch tower views", note: "Look out over the valley, with mist drifting through the forest below.", image: { src: i.activityWatchtowerView, alt: "A misty valley seen from the watch tower" } },
        { name: "Campfire with music", note: "Evenings with warmth, soft sounds and an open sky.", image: { src: i.activityCampfire, alt: "A campfire glowing on the lawn with seating around it" } },
        { name: "Fishing", note: "A calm spot by the water where you can cast a line, unwind and enjoy the gentle rhythm of the river.", image: { src: i.activityFishing, alt: "A guest fishing by a pond beside the tree house" } },
        { name: "Riverside picnic", note: "A picnic laid out on the lawn above the weir.", image: { src: i.picnicRiver, alt: "A couple on a picnic blanket on the grass beside the river weir" } },
        { name: "Pond walk", note: "A quiet, shaded spot to sit and listen to the forest.", image: { src: i.pondMist, alt: "A guest sitting in a chair under huge trees beside the pond" } },
      ],
      also: ["Tree house experience", "Infinity pool"],
    },
    {
      title: "The ‘let’s see if you can do this’ zone",
      blurb: "Rope and adventure: a lively space where balance, coordination and laughter come together, supervised and safe, for families, couples and groups.",
      items: [
        { name: "Burma bridge", note: "A suspended rope bridge that gently sways as you cross. Fun, steady and great for building confidence.", image: { src: i.ropeBurmaBridge, alt: "Two guests crossing a swaying rope bridge in the forest" } },
        { name: "Land walk", note: "A narrow rope path just above the ground, perfect for testing coordination while fully supported.", image: { src: i.ropeLandWalk, alt: "Guests on a rope walkway among the trees" } },
        { name: "Chaplin walk", note: "A quirky balancing activity with unexpected motions that make even adults laugh like children.", image: { src: i.ropeChaplinWalk, alt: "Guests on a balancing course high among the trees" } },
        { name: "One-step and two-step walks", note: "An elevated walkway of single steps with a small burst of thrill and a view of the surroundings.", image: { src: i.ropeOneStep, alt: "A guest crossing a one-step rope walkway between trees" } },
        { name: "Big foot", note: "Oversized steps that make you adjust your pace and balance: simple, amusing and great for all ages.", image: { src: i.ropeBigFoot, alt: "Guests crossing a rope course of wide wooden steps" } },
        { name: "Snake path", note: "A winding rope trail with twists and turns that keeps you focused while still being playful.", image: { src: i.ropeSnakePath, alt: "Guests on the winding snake path rope course" } },
        { name: "Swing walk", note: "A series of lightly swinging platforms that challenge your rhythm and stability.", image: { src: i.ropeSwingWalk, alt: "Guests crossing swinging platforms between trees" } },
        { name: "Multi vine", note: "Vertical hanging ropes that need a careful grip and steady footwork, one of the most engaging challenges in the zone.", image: { src: i.ropeMultiVine, alt: "Guests on a multi-line rope course" } },
        { name: "Two step", note: "A pair of bamboo poles to balance between, with a harness and a guide.", image: { src: i.ropeTwoStep, alt: "A guest balancing between tall bamboo poles in the forest" } },
      ],
      also: ["Earthquake walk"],
    },
    {
      title: "Family time without the screens",
      blurb: "Parents get space to unwind, kids find plenty to explore, and everyone ends up spending more time together.",
      items: [
        { name: "Board games and chess", note: "Billiards, carrom, board games and a chess lounge for slower afternoons.", image: { src: i.activityBoardGames, alt: "Two guests playing chess in the indoor lounge" } },
        { name: "Outdoor games", note: "Badminton, cricket and a children’s park on the lawn.", image: { src: i.activityOutdoorGames, alt: "Guests playing on the lawn beside a wooden fence" } },
        { name: "Fish feeding", note: "A favourite with the little ones, feeding the fish at the pond.", image: { src: i.activityFishFeeding, alt: "A guest feeding the fish beside an ornate fence" } },
        { name: "Archery", note: "Try your aim at the range on the lawn.", image: { src: i.activityArchery, alt: "A guest drawing a bow towards a target" } },
        { name: "Air gun shooting", note: "Take a few supervised shots at the target range.", image: { src: i.activityAirgun, alt: "A guest aiming an air gun on the lawn" } },
      ],
      also: ["Electric car and bike rides (for kids up to 8 years)", "Chocolate making sessions (with cartoon moulds)", "Billiards", "Carrom", "Badminton", "Cricket", "Children’s park"],
    },
  ],
};
