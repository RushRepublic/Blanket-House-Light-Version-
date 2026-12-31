import { daysImg as i } from "../images";
import type { WellnessContent } from "../../_core/types";

export const wellness: WellnessContent = {
  seo: {
    title: "Ayurveda & Wellness | Thulasi Spa, Blanket Days Thekkady",
    description: "Tailored Ayurveda packages, experienced therapists and yoga at Thulasi Ayurveda Spa, Blanket Days Resort & Spa in Thekkady.",
  },
  plainHeading: true,
  banner: {
    eyebrow: "Ayurveda & wellness",
    title: "Serenity and rejuvenation at Thulasi",
    lede: "Your oasis of wellness among spice-scented air and green hills.",
    image: { src: i.wellnessTreatment, alt: "An Ayurveda head treatment on a terrace with misty hills behind" },
  },
  intro: {
    title: "Harmonising mind, body and soul",
    paragraphs: [
      "Thulasi Ayurveda Spa is a sanctuary for holistic wellness, set in spice-scented air and lush greenery. Rooted in ancient Ayurvedic traditions, it offers personalised treatments and packages designed to harmonise mind, body and soul.",
    ],
    image: { src: i.daysAyurvedaRoom, alt: "A treatment room at Thulasi Ayurveda Spa with a carved ceiling and wooden table" },
  },
  blocks: [
    {
      title: "Tailored wellness packages",
      body: "Our packages are curated to promote rejuvenation, healing and renewal. From traditional Ayurvedic therapies to specialised treatments, our practitioners shape each programme to your needs and help restore balance.",
      image: { src: i.wellnessTreatment2, alt: "A therapist preparing a treatment at the spa" },
    },
    {
      title: "Experienced practitioners and therapists",
      body: "A team of highly skilled Ayurvedic practitioners and therapists bring years of experience to every session. They combine ancient healing practice with modern technique, so each guest gets personal care and attention.",
      image: { src: i.daysAyurvedaHerbalBolus, alt: "Herbal bolus treatment being prepared by a therapist" },
    },
    {
      title: "Revitalise your being",
      body: "Immerse yourself in a holistic wellness journey. The programmes aim for mental rejuvenation as well as physical healing, and for a lasting sense of inner peace.",
      image: { src: i.wellnessYogaDeck, alt: "Guests practising yoga on the deck above the hills" },
    },
  ],
  therapies: { title: "Treatments and therapies", names: ["Abhyanga (therapeutic oil massage)", "Shirodhara (oil treatment for mental relaxation)", "Panchakarma (detoxification therapies)", "Yoga sessions", "Personalised wellness packages"] },
};
