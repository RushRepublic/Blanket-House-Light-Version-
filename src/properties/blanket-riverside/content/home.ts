import { riversideImg as i } from "../images";
import type { HomeContent } from "../../_core/types";

export const home: HomeContent = {
  seo: {
    title: "Blanket Riverside Resort & Spa | Luxury Riverside Resort in Munnar, Kerala",
    description:
      "A luxury riverside resort on the banks of the Muthirapuzha River in Munnar. River-view rooms, garden villas and private pool villas, the Tulasi Ayurveda Spa, Riverbabble restaurant and curated experiences.",
  },
  hero: {
    eyebrow: "Munnar, Kerala",
    title: "A luxury riverside resort in Munnar",
    lede: "River-view rooms and private pool villas on the banks of the Muthirapuzha, away from the crowds of Munnar town.",
    image: { src: i.resortDuskRiver, alt: "Blanket Riverside Resort & Spa at dusk, its riverside deck lit above the misty Muthirapuzha River", focus: "50% 55%" },
  },
  welcome: {
    eyebrow: "Our story",
    title: "Ours is a story shaped by time, nature and vision",
    subtitle: "On the tranquil banks of the Muthirapuzha River",
    paragraphs: [
      "Blanket Riverside Resort & Spa, Munnar stands today as a symbol of refined comfort on the tranquil banks of the Muthirapuzha River, but its roots run deep in the land’s quiet charm.",
      "The resort offers 32 rooms, suites and villas, each with a private balcony and views of the river, the gardens or the green valley. Some villas have their own private pool.",
      "It is a calm alternative to the busy hotels in Munnar town, made for couples, families and anyone who wants nature without giving up comfort.",
    ],
    link: { label: "Discover our story", href: "about" },
    images: [
      { src: i.resortAerialRaft, alt: "Aerial view of the resort’s cottages above the river, with a bamboo raft crossing the water" },
      { src: i.deckLanterns, alt: "The Riverside Deck lit with lanterns above the river at dusk" },
      { src: i.picnicRiver, alt: "A couple on a picnic blanket beside the river weir" },
      { src: i.resortAerialDusk, alt: "The river and the lit resort among misty hills at dusk" },
    ],
  },
  rooms: {
    eyebrow: "Rooms & villas",
    title: "Choose your cosy space",
    lede: "Six ways to stay by the river, each with a private balcony and a view of the water or the valley.",
  },
  features: [
    {
      id: "couples",
      eyebrow: "For couples",
      title: "Dreaming of a private getaway?",
      body: "A private pool villa, a floating breakfast in your own pool, a candle-light dinner by the river and a spa session for two make Blanket Riverside a favourite for honeymoons and anniversaries.",
      image: { src: i.candleRiver, alt: "A couple having a candle-light dinner on a deck above the river" },
      link: { label: "See our packages", href: "offers" },
      chips: ["Private pool villa", "Floating breakfast", "Candlelight dinner by the river", "Spa session for two", "Red wine on arrival"],
    },
    {
      id: "families",
      eyebrow: "For families",
      title: "Looking for a family-friendly retreat?",
      body: "Spacious villas with living areas, a kids’ menu and plenty for children to do, from feeding the fish to chocolate-making, while parents get space to unwind.",
      image: { src: i.activityFishFeeding, alt: "A guest feeding the fish at the resort’s pond" },
      link: { label: "Things to do", href: "activities" },
      chips: ["Kids’ menu", "Feeding fish", "Electric car and bike rides for kids", "Kids’ chocolate-making", "Riverside picnics"],
    },
    {
      id: "experiences",
      eyebrow: "Local experiences",
      title: "Ready to experience Munnar beyond the guidebooks?",
      body: "Try the Kerala you came looking for: dress in a kasavu saree or mundu, draw a kolam, walk a spice plantation, taste tea and cook alongside our chefs.",
      image: { src: i.activityTea, alt: "A host explaining a tea tasting to two guests at a laid table on the lawn" },
      link: { label: "See experiences", href: "activities" },
      chips: ["Kerala attire experience", "Kolam drawing", "Spice plantation visit", "Tea tasting", "Cooking demonstration"],
    },
    {
      id: "day",
      eyebrow: "A day here",
      title: "Want to see what a day here feels like?",
      body: "Step into moments made just for you: a game of chess in the lounge, a ride along the river, birdwatching from the forest watch tower, a bamboo raft across the water and a walk through the bamboo forest.",
      image: { src: i.activityHorse, alt: "A guest riding a horse along a stone path beside the river" },
      chips: ["Indoor chess lounge", "Riverside horse riding", "Watch tower birdwatching", "Bamboo rafting (Kadathu)", "Bamboo forest walk", "Forest rope course"],
    },
    {
      id: "spa",
      eyebrow: "Tulasi Ayurveda Spa",
      title: "Wellness, personalised to you",
      body: "A sanctuary that blends refined spa rituals with the depth of Ayurvedic wisdom, with professional therapists dedicated to restoring ease, clarity and calm. Seeking authentic Ayurvedic treatment? A certified Ayurveda doctor is available on request for personalised therapies and treatments.",
      image: { src: i.roomCascadeTub, alt: "A guest relaxing in a rose-petal bath beside a glass wall overlooking the misty valley" },
    },
    {
      id: "dining",
      eyebrow: "The art of dining",
      title: "An ode to the world’s flavours, served with a touch of magic",
      body: "Riverbabble restaurant brings Kerala, Indian, Asian and continental cuisines together beside the river, with a deck that looks over the bamboo forest.",
      image: { src: i.diningHall, alt: "The bright, arched dining hall at Riverbabble restaurant" },
      link: { label: "Explore dining", href: "dining" },
    },
    {
      id: "explore",
      eyebrow: "Around the resort",
      title: "Step out and explore Munnar",
      body: "Waterfalls, viewpoints, tea museums and heritage churches are all within reach. See what is nearby and how far each place is from the resort.",
      image: { src: i.resortHillsAerial, alt: "The green hills and valley around the resort seen from the air" },
      link: { label: "Explore Munnar", href: "explore" },
    },
  ],
  cta: {
    title: "Book your stay at Blanket Riverside",
    body: "Book directly on our website for the best available rates, or call or WhatsApp us on +91 82818 06611.",
  },
};
