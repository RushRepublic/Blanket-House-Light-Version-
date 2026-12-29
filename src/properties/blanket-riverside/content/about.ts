import { riversideImg as i } from "../images";
import type { AboutContent } from "../../_core/types";

export const about: AboutContent = {
  seo: {
    title: "Our Story & Heritage | Blanket Riverside Resort & Spa, Munnar",
    description: "Learn about the heritage and vision of Blanket Riverside Resort & Spa: a story of hospitality, nature and craftsmanship in the mist-laden hills of Munnar.",
  },
  banner: {
    eyebrow: "About us",
    title: "Beneath the mist, there is a story etched in soil",
    image: { src: i.resortAerialDusk, alt: "The Muthirapuzha River and the lit resort among misty hills at dusk" },
  },
  paragraphs: [
    "Ours is a story shaped by time, nature and vision. Amidst the mist-laden hills of Munnar, the story of Blanket Riverside Resort & Spa, a luxury riverside resort, runs deep through time and terrain.",
    "What began in the late 19th century, when the Kannan Devan Hills were first cultivated into fragrant plantations, grew through generations of settlers who shaped the land with their hands and dreams.",
  ],
  sections: [
    {
      title: "A legacy of spice and soil",
      body: "Among those settlers was P.B. Syed Muhammed, whose family turned these fertile slopes into thriving spice plantations. The legacy was later nurtured by his son, Mr. Shukoor, who transformed a humble cardamom dryer into a welcoming farmstay.",
      image: { src: i.activitySpiceWalkAerial, alt: "Guests walking a track through a spice plantation, seen from above" },
    },
    {
      title: "From Rivulet Resort to Blanket Riverside",
      body: "That seed of hospitality evolved into Rivulet Resort, a serene riverside retreat by the Muthirapuzha River, echoing both nature’s calm and the spirit of progress marked by the nearby Pallivasal Powerhouse, Asia’s first hydroelectric project.",
      image: { src: i.resortFromRiver, alt: "The resort’s buildings above the weir on the Muthirapuzha River" },
    },
    {
      title: "A new vision in 2011",
      body: "In 2011, Mr. Shukoor and Mr. Ajith carried this legacy forward with a new vision: to create a destination where nature, comfort and craftsmanship converge. Blanket Riverside Resort & Spa, Munnar was born, a premium resort offering world-class hospitality, riverside tranquillity and Ayurvedic spa experiences inspired by rich traditions.",
      image: { src: i.activityNatureBamboo, alt: "Guests walking a path through a tall bamboo forest" },
    },
    {
      title: "More than just a stay",
      body: "Here, luxury flows with nature, and every stay becomes part of a story the land continues to tell. Welcome to Blanket Riverside Resort & Spa, Munnar.",
      image: { src: i.activityKadathu, alt: "A bamboo raft crossing the Muthirapuzha River below the resort" },
    },
  ],
  why: [
    { title: "On the river", body: "Set on the banks of the Muthirapuzha River at Chithirapuram, with every room facing the water, the gardens or the green valley." },
    { title: "Private balconies and pool villas", body: "All 32 rooms, suites and villas have a private balcony, and some villas have their own private pool." },
    { title: "Away from the crowds", body: "A calm alternative to the busy hotels in Munnar town, a short drive from the sights." },
    { title: "Tulasi Ayurveda Spa", body: "Traditional Kerala Ayurveda treatments by professional therapists, with a certified Ayurveda doctor available on request." },
    { title: "Riverbabble restaurant", body: "Multi-cuisine dining among the bamboo groves, with floating breakfasts and riverside dinners for couples." },
    { title: "Curated experiences", body: "Bamboo rafting, spice walks, tea tasting, cooking demonstrations and a forest rope course, all on the property." },
  ],
};
