import { hotelImg as i } from "../images";
import type { HomeContent } from "../../_core/types";

export const home: HomeContent = {
  seo: {
    title: "Blanket Hotel & Spa | Luxury Resort in Munnar near Attukad Waterfalls",
    description:
      "A luxury resort in Munnar above the Attukad Waterfalls in Pallivasal. 42 rooms and suites with valley views and private balconies, an infinity pool, Thulasi Ayurveda Spa and fine dining.",
  },
  hero: {
    video: "1245398387", // Vimeo: the main-site hero film, temporary until the client sends the Hotel's own
    eyebrow: "Pallivasal, Munnar",
    title: "A luxury hotel above the Attukad Waterfalls",
    lede: "Mist, tea gardens and a waterfall at your window. Valley-view suites, an infinity pool and an Ayurveda spa in the hills of Munnar.",
    image: { src: i.exterior1, alt: "Blanket Hotel & Spa standing among misty forested hills in Munnar", focus: "50% 45%" },
  },
  welcome: {
    eyebrow: "Welcome",
    title: "Where nature meets indulgence",
    subtitle: "Beside the Attukad Waterfalls, Pallivasal",
    paragraphs: [
      "Set amid misty hills near the Attukad Waterfalls, Blanket Hotel & Spa is a luxury resort where every suite opens to river and valley views, with private balconies and, in some, a jacuzzi.",
      "Eco-friendly design, an Ayurveda spa and fine dining come together for honeymoons, families and quiet getaways, with tea plantations and Munnar’s best sights close by.",
    ],
    link: { label: "Discover our story", href: "about" },
    images: [
      { src: i.exterior9, alt: "The hotel above the Attukad Waterfalls with mist rolling through the valley" },
      { src: i.fallsView12, alt: "A guest having breakfast on the Falls View terrace with the waterfall behind" },
      { src: i.roomHoneymoonPavilion2, alt: "A Honeymoon Pavilion room with a balcony looking out to the waterfall" },
      { src: i.pool33, alt: "The infinity pool seen from above, with the waterfall below" },
    ],
  },
  rooms: {
    eyebrow: "Rooms & suites",
    title: "Five ways to wake up to the valley",
    lede: "From the Camellia to the Presidential Suite, every room has a view of the hills, the river or the falls.",
  },
  features: [
    {
      id: "couples",
      eyebrow: "For couples",
      title: "Dreaming of a romantic escape?",
      body: "A jacuzzi facing the valley, a candle-light dinner and a spa session for two. The Honeymoon Pavilion and the Presidential Suite are made for honeymoons and anniversaries.",
      image: { src: i.roomPresidential23, alt: "A guest on the Presidential Suite balcony above the waterfall" },
      link: { label: "See our packages", href: "offers" },
      chips: ["Jacuzzi suites", "Candle-light dinner", "Flower-bed decoration", "Couples massage"],
    },
    {
      id: "families",
      eyebrow: "For families",
      title: "Looking for a family-friendly retreat?",
      body: "A swimming pool with valley views, a mountain garden for children, indoor games and a recreation centre, and the Bliss Package with meals, spa and cultural evenings included.",
      image: { src: i.pool34, alt: "A guest swimming in the pool beside the glass-fronted building" },
      link: { label: "See the Bliss Package", href: "offers" },
      chips: ["Swimming pool", "Mountain garden", "Recreation centre", "Doctor on call 24x7"],
    },
    {
      id: "experiences",
      eyebrow: "Experiences",
      title: "Ready to experience Munnar beyond the guidebooks?",
      body: "Walk to the Attukad Waterfalls with our naturalist, visit a tea-estate village, trek Chokramudi or the Letchmi Hills, or join a heritage walk through old Munnar.",
      image: { src: i.exterior40, alt: "Tea slopes and a river running through the valley below the hotel" },
      link: { label: "See experiences", href: "activities" },
      chips: ["Attukad nature walk", "Tea tasting", "Chokramudi trek", "Heritage walk"],
    },
    {
      id: "spa",
      eyebrow: "Thulasi Ayurveda",
      title: "Restore with Kerala’s healing tradition",
      body: "Traditional Kerala therapies, herbal treatments and experienced therapists at Thulasi Ayurveda, our in-house sanctuary, with yoga and meditation in the mountain air.",
      image: { src: i.ayurveda41, alt: "A treatment table in the Thulasi Ayurveda Spa with a lamp and rose petals, beside a large window" },
      link: { label: "Explore Ayurveda", href: "wellness" },
    },
    {
      id: "dining",
      eyebrow: "The dining experience",
      title: "Multi-cuisine dining with the falls in view",
      body: "Kerala, Indian, continental and oriental dishes in our multi-cuisine restaurant, an open Falls View restaurant for tea and bistro food, and 24-hour room dining.",
      image: { src: i.fallsView18, alt: "The open-air Falls View restaurant looking over the green valley" },
      link: { label: "Explore dining", href: "dining" },
    },
    {
      id: "explore",
      eyebrow: "Around the hotel",
      title: "Step out and explore Munnar",
      body: "Eravikulam National Park, Mattupetty Dam, the tea museum and Echo Point are all within reach, and the Attukad Waterfalls are on your doorstep.",
      image: { src: i.exterior8, alt: "The hotel on a green hillside above the river valley" },
      link: { label: "Explore Munnar", href: "explore" },
    },
  ],
  cta: {
    title: "Book your stay at Blanket Hotel & Spa",
    body: "Book directly on our website for the best available rates, or call or WhatsApp us on +91 82818 06633.",
  },
};
