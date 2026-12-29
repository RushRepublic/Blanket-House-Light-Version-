import { daysImg as i } from "../images";
import type { AboutContent } from "../../_core/types";

export const about: AboutContent = {
  seo: {
    title: "About Blanket Days Resort & Spa | Thekkady, Kerala",
    description: "Blanket Days Resort & Spa is a haven of tranquillity on the slopes of Thekkady, with individual cottages, an Ayurveda spa and a commitment to sustainable luxury.",
  },
  banner: {
    eyebrow: "About us",
    title: "Escape to elegance, embrace serenity",
    image: { src: i.exteriorMist, alt: "Blanket Days Resort & Spa among misty green hills in Thekkady" },
  },
  paragraphs: [
    "Blanket Days Resort & Spa, Thekkady is a proud unit of Auric Hospitality, promoted by Blanket Hotels & Resorts. Together we are committed to curating experiences that celebrate luxury, comfort and the essence of the natural world.",
    "Set on the verdant slopes of Thekkady, Blanket Days is more than a resort. It is a haven of tranquillity where individual cottages give you a private sanctuary to unwind, indulge and reconnect with the outdoors.",
  ],
  sections: [
    {
      title: "The resort",
      body: "Blanket Days is an experience, not only a destination. It blends into its surroundings and offers a harmonious escape for families and couples alike. With a commitment to sustainable luxury, we have made an eco-friendly haven that invites you to rediscover the rhythms of nature.",
      image: { src: i.exteriorCottages, alt: "Thatched cottages of Blanket Days seen from above, set into the forest" },
    },
    {
      title: "Accommodations",
      body: "Our individual cottages blend contemporary elegance with traditional charm. Wake to views of the Western Ghats, and let the calm fill your senses. Each cottage is a quiet retreat with modern amenities.",
      image: { src: i.roomElettariaBedroom, alt: "A light, airy cottage bedroom with a view of the trees" },
    },
    {
      title: "Activities",
      body: "Adventure and relaxation go hand in hand here. Explore the wildlife sanctuary, set out on guided treks, take on the rope course, or simply luxuriate in the spa and wellness centre.",
      image: { src: i.daysRopeBridge, alt: "Guests crossing a rope bridge in the forest" },
    },
    {
      title: "Culinary delights",
      body: "Savour the flavours of Thekkady at our restaurant. Our chefs craft a menu that showcases the region’s tastes, so you can dine in elegance and enjoy the gastronomic side of Kerala.",
      image: { src: i.diningCurry, alt: "A Kerala curry in a brass pot garnished with cardamom" },
    },
  ],
  why: [
    { title: "Nature’s embrace", body: "Blanket Days is cocooned in greenery, the perfect escape for nature lovers." },
    { title: "Luxury redefined", body: "Premium amenities and attentive service give you the best of modern comfort." },
    { title: "Tailored experiences", body: "We shape each stay around your preferences, so your time with us is yours alone." },
  ],
};
