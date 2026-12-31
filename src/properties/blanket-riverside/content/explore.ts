import { riversideImg as i } from "../images";
import type { ExploreContent } from "../../_core/types";
import { sight } from "../../_core/sights/sights";

const RESORT = "Blanket Riverside Resort & Spa";

export const explore: ExploreContent = {
  seo: {
    title: "Explore Munnar | Attractions Near Blanket Riverside Resort & Spa",
    description: "Waterfalls, viewpoints, tea museums, heritage churches and national parks near Blanket Riverside Resort & Spa, with distances from the resort.",
  },
  banner: {
    eyebrow: "Explore Munnar",
    title: "Step out and explore Munnar",
    image: { src: i.resortHillsAerial, alt: "The green hills and valley around Blanket Riverside seen from the air" },
  },
  intro: "Nearby attractions from Blanket Riverside Resort & Spa, with the distance from the resort. Our team can arrange a car and a guide for a full day out.",
  attractions: [
  {
    ...sight("chenkulam-dam", RESORT),
    name: "Sengulam (Chenkulam) Dam",
    distance: "8.8 km",
    body: "A serene dam surrounded by misty hills, ideal for boating and peaceful retreats.",
    timings: "9:00 AM – 6:00 PM"
  },
  {
    ...sight("attukad-waterfalls", RESORT),
    name: "Attukad Waterfalls",
    distance: "11 km",
    body: "A scenic waterfall nestled between Munnar and Pallivasal, Attukad Waterfalls is surrounded by rolling hills and lush greenery. Popular among nature lovers and trekkers, it becomes especially spectacular during the monsoon season. The peaceful setting makes it ideal for photography, short hikes, and relaxing amidst nature.",
    highlights: "Waterfalls, trekking, and photography."
  },
  {
    ...sight("anakkulam", RESORT),
    name: "Anakulam",
    distance: "13 km",
    body: "Anakulam is a picturesque village famous for regular elephant sightings near its rivers and streams. Visitors can observe elephants in their natural habitat while enjoying the area's serene landscapes, making it a rewarding destination for wildlife and nature enthusiasts.",
    highlights: "Elephant viewing and photography."
  },
  {
    ...sight("tea-plantation", RESORT),
    name: "Spice & Tea Plantations",
    distance: "14 km",
    body: "Munnar's spice and tea plantations provide an authentic insight into the cultivation of cardamom, pepper, cinnamon, and tea. Guided tours allow visitors to learn traditional farming methods, enjoy tastings, and experience the region's rich agricultural heritage.",
    timings: "9:00 AM – 5:00 PM"
  },
  {
    ...sight("kolukkumalai", RESORT),
    name: "Kolukkumalai Tea Estate",
    distance: "15 km",
    body: "Kolukkumalai Tea Estate, one of the world's highest tea plantations, offers breathtaking views from nearly 7,900 feet above sea level. Visitors can tour its century-old factory, learn traditional tea processing methods, and enjoy memorable jeep rides through scenic terrain.",
    highlights: "Tea estate and panoramic views."
  },
  {
    ...sight("tata-tea-museum", RESORT),
    name: "Tea Museum",
    distance: "16 km",
    body: "The Tea Museum presents the fascinating history of Munnar's tea industry. Visitors can explore vintage machinery, learn about tea processing techniques, and enjoy tea-tasting sessions. It offers valuable insights into the evolution of tea cultivation that shaped the region's identity.",
    timings: "9:00 AM – 4:00 PM (Closed Mondays)"
  },
  {
    ...sight("eravikulam-national-park", RESORT),
    name: "Eravikulam National Park",
    distance: "22 km",
    body: "Eravikulam National Park is home to the endangered Nilgiri Tahr and features rolling grasslands, shola forests, and spectacular mountain views. Renowned for its biodiversity and seasonal Neelakurinji blooms, it offers visitors a chance to experience Munnar's rich natural heritage.",
    timings: "7:30 AM – 4:00 PM (Closed Feb–Mar)",
    highlights: "Wildlife, trekking, and scenic beauty."
  },
  {
    ...sight("lockhart-tea-estate", RESORT),
    name: "Harrison Malayalam Tea Factory, Lockhart",
    distance: "23 km",
    body: "Harrison Malayalam Tea Factory offers an immersive look into tea production, from leaf processing to packaging. Guided tours showcase both traditional and modern techniques, allowing visitors to understand tea-making while enjoying the opportunity to purchase premium-quality teas.",
    timings: "9:00 AM – 4:00 PM"
  },
  {
    ...sight("chinnakanal-waterfalls", RESORT),
    name: "Chinnakanal Waterfalls",
    distance: "23 km",
    body: "Also known as Power House Waterfalls, Chinnakanal Waterfalls cascades through lush greenery and hill slopes. Fed by streams from the Suryanelli region, it is particularly beautiful during the monsoon and provides excellent opportunities for photography and nature appreciation.",
    highlights: "Scenic waterfall and lush surroundings."
  },
  {
    ...sight("mattupetty-dam", RESORT),
    name: "Mattupetty Dam",
    distance: "25 km",
    body: "Mattupetty Dam is a picturesque reservoir surrounded by tea plantations and rolling hills. Popular for boating and picnics, it offers tranquil views and refreshing mountain scenery. Visitors may also spot wildlife, including elephants, making it one of Munnar's most loved attractions.",
    highlights: "Boating, serene views, and elephant sightings."
  },
  {
    ...sight("echo-point", RESORT),
    name: "Echo Point",
    distance: "26 km",
    body: "Echo Point is famous for its natural echo phenomenon, where voices reverberate across the hills. Surrounded by misty mountains and scenic landscapes, it offers boating opportunities and stunning views. The unique acoustic experience and natural beauty attract visitors of all ages.",
    highlights: "Boating, natural echo, and picturesque surroundings."
  },
  {
    ...sight("gap-road", RESORT),
    name: "Lockhart Gap Viewpoint",
    distance: "27 km",
    body: "Lockhart Gap Viewpoint offers stunning views of valleys, mountains, and winding roads. Named after the heart-shaped gap formed by surrounding hills, it is a favorite destination for photographers, trekkers, and travelers looking to experience Munnar's dramatic landscapes.",
    timings: "6:00 AM – 6:00 PM"
  },
  {
    ...sight("anayirankal-dam", RESORT),
    name: "Anayirangal Dam",
    distance: "28 km",
    body: "Anayirangal Dam is a scenic reservoir surrounded by tea gardens and evergreen forests. Known for its calm waters and frequent elephant sightings, it offers boating experiences and breathtaking views, making it a must-visit destination for nature lovers.",
    timings: "6:00 AM – 6:00 PM"
  },
  {
    ...sight("yellapetti-estate", RESORT),
    name: "Yellapetty Estate",
    distance: "43 km",
    body: "The last village of Munnar, located on the Kerala–Tamil Nadu border. Offers breathtaking views of tea plantations, valleys, and rural charm.",
    highlights: "Trekking, tea plantations, and scenic views."
  },
  {
    ...sight("top-station", RESORT),
    name: "Top Station",
    distance: "49 km",
    body: "Top Station is Munnar's highest viewpoint, offering spectacular panoramas of the Western Ghats and Theni Valley. Known for its cool climate and stunning scenery, it is also famous for the rare Neelakurinji flowers that bloom once every twelve years.",
    highlights: "Panoramic views and trekking."
  },
  {
    ...sight("marayoor", RESORT),
    name: "Sandalwood Forests, Marayoor",
    distance: "51 km",
    body: "Marayoor is renowned for its rare natural sandalwood forests, ancient rock paintings, and rich cultural heritage. The region's scenic landscapes, sugarcane fields, and historical significance make it an excellent destination for travelers seeking both nature and history."
  },
  {
    ...sight("chinnar-wildlife-sanctuary", RESORT),
    name: "Chinnar Wildlife Sanctuary",
    distance: "63 km",
    body: "Chinnar Wildlife Sanctuary is a biodiversity hotspot known for its unique ecosystems and wildlife, including the endangered Grizzled Giant Squirrel. Visitors can enjoy guided treks, nature walks, and wildlife experiences while exploring one of Kerala's most ecologically significant regions.",
    timings: "8:00 AM – 5:00 PM",
    highlights: "Wildlife spotting and nature walks."
  },
  {
    ...sight("chithirapuram", RESORT),
    name: "Chithirapuram",
    distance: "11 km from Munnar town",
    body: "Home to the Pallivasal Hydel Power Project, the first hydroelectric project in Kerala, with tea plantations, waterfalls and winding roads that suit cycling.",
    highlights: "Old-world village, tea plantations and cycling roads.",
  },
  {
    ...sight("chenduvarai-estate", RESORT),
    name: "Chenduvarai Estate",
    distance: "36 km from Pallivasal",
    body: "A large tea estate on the Kerala–Tamil Nadu border, made up of the old Top Station estates.",
    highlights: "Tea estate history on the border.",
  },
  {
    ...sight("perimbankuthu-waterfalls", RESORT),
    name: "Perimbankuthu Waterfalls",
    distance: "43 km from Pallivasal",
    body: "A waterfall at Anakkulam near Mankulam, with a bamboo forest on one side that elephants visit and rubber plantations on the other.",
    highlights: "A quiet waterfall in forest country.",
  },
  {
    ...sight("anakkulam-elephant-watering-spot", RESORT),
    name: "Anakkulam Elephant Watering Spot",
    distance: "48 km from Pallivasal",
    body: "A ghat on the Nallathanniyar stream where herds of wild elephants come to drink, visible from the road.",
    highlights: "Wild elephant sightings from the road.",
  },
  {
    name: "Ripple Waterfalls",
    distance: "7.5 km",
    body: "Ripple Waterfalls is a peaceful and lesser-known attraction surrounded by lush greenery. Its tranquil setting and soothing ambiance make it ideal for relaxation, photography, and enjoying the quiet beauty of nature away from the more crowded tourist spots.",
    highlights: "Peaceful environment and scenic beauty."
  },
  {
    name: "Chunayammakkal Waterfalls",
    distance: "7.6 km",
    body: "Located near Pothupara, this hidden gem is ideal for off-road travelers and adventure seekers. The drive and short trek offer an exhilarating experience.",
    highlights: "Off-road adventure and natural beauty."
  },
  {
    name: "CSI Christ Church",
    distance: "8.2 km",
    body: "Built in 1910, CSI Christ Church reflects Munnar's colonial heritage through its Gothic architecture and stained-glass windows. Surrounded by serene landscapes, the church stands as a historical landmark that offers visitors a glimpse into the region's British-era past and spiritual traditions.",
    timings: "8:00 AM – 6:30 PM"
  },
  {
    name: "Pothamedu Viewpoint",
    distance: "10 km",
    body: "Pothamedu Viewpoint offers sweeping views of Munnar's tea, coffee, and cardamom plantations. Overlooking misty valleys and rolling hills, it is one of the best places to witness sunrise and sunset. The breathtaking landscape and cool mountain air make it a favorite spot for sightseeing and photography.",
    highlights: "Scenic views, tea plantations, and photography."
  },
  {
    name: "Blossom Park",
    distance: "12 km",
    body: "Blossom Park is a beautifully maintained recreational park featuring gardens, boating, cycling, and family-friendly activities. Surrounded by vibrant flowers and greenery, it provides a peaceful escape for couples and families. The park's scenic pathways and relaxing atmosphere make it perfect for leisure outings.",
    timings: "8:00 AM – 7:00 PM",
    highlights: "Leisure activities, boating, and floral gardens."
  },
  {
    name: "Munnar War Memorial",
    distance: "13 km",
    body: "Located near the Munnar Supply Association Departmental Store in Old Munnar, the War Memorial stands as a simple yet poignant tribute to soldiers who lost their lives during World War II. Built by the British after the war, this stone monument reflects Munnar’s colonial past.",
    highlights: "Historical significance and remembrance."
  },
  {
    name: "Munnar Town",
    distance: "14 km",
    body: "Munnar Town is the vibrant heart of the hill station, known for its cool climate, colonial charm, spice shops, tea outlets, and lively markets. Serving as a gateway to nearby attractions, it blends natural beauty, culture, and local experiences, making it an ideal base for travelers.",
    highlights: "Shopping, local markets, and tea culture."
  },
  {
    name: "Mount Carmel Church",
    distance: "15 km",
    body: "Established in 1898, Mount Carmel Church is the first Catholic church in the High Ranges. Rich in history and heritage, it played an important role in the lives of tea plantation communities. Its peaceful atmosphere and colonial charm make it a meaningful place to visit.",
    timings: "8:00 AM – 6:00 PM",
    highlights: "Historical church, colonial architecture, and spiritual heritage."
  },
  {
    name: "KFDC Flower Garden",
    distance: "16 km",
    body: "KFDC Flower Garden showcases a colorful collection of roses, orchids, dahlias, and exotic plants. Landscaped pathways, well-maintained gardens, and a greenhouse create a delightful experience for visitors. It is a perfect destination for families, nature enthusiasts, and photography lovers.",
    timings: "9:00 AM – 5:00 PM"
  },
  {
    name: "High Range Club",
    distance: "17 km",
    body: "Established in 1905, this colonial-era planters’ club in Munnar beautifully preserves the charm of the British period. Surrounded by greenery, it features elegant architecture, vintage interiors, and a serene atmosphere. Facilities include a 9-hole golf course, tennis and squash courts, billiards, and a library.",
    highlights: "Heritage, leisure, and colonial architecture."
  },
  {
    name: "Photo Point",
    distance: "18 km",
    body: "Nestled along the Munnar–Mattupetty road, Photo Point is one of Munnar's most scenic and photographed spots, offering picture-perfect views in every frame."
  },
  {
    name: "Srishti Welfare Centre",
    distance: "18 km",
    body: "Srishti Welfare Centre is a unique initiative that empowers differently abled individuals through vocational training and employment. Visitors can explore handcrafted products, natural-dye fabrics, and handmade paper while supporting a meaningful social enterprise that promotes inclusion and sustainable livelihoods.",
    highlights: "Social enterprise, crafts, and handmade products."
  },
  {
    name: "Carmelagiri Elephant Park",
    distance: "20 km",
    body: "Carmelagiri Elephant Park offers visitors a chance to interact with elephants and enjoy guided rides through scenic surroundings. Set amidst Munnar's lush landscapes, the park provides memorable experiences while showcasing the region's natural beauty, tea plantations, and forest-covered hills.",
    timings: "9:00 AM – 5:00 PM"
  },
  {
    name: "Anamudi Peak",
    distance: "22 km",
    body: "Anamudi Peak, the highest mountain in South India, rises majestically within Eravikulam National Park. Although direct trekking to the summit is restricted, visitors can enjoy nearby viewpoints, scenic trails, and magnificent mountain landscapes that showcase the grandeur of the Western Ghats.",
    highlights: "Mountain viewpoints, scenic trails, and photography."
  },
  {
    name: "Rock Cave / Malayil Kallan Guha",
    distance: "26 km",
    body: "A natural cave along Gap Road is believed to have sheltered a bandit named Malayil Kallan. Offers scenic views and local legends.",
    highlights: "Myth, geology, and nature."
  },
  {
    name: "Viripara Waterfalls",
    distance: "27 km",
    body: "Viripara Waterfalls is a hidden gem surrounded by dense greenery and scenic trails. The peaceful atmosphere, refreshing waters, and natural beauty create a perfect retreat for relaxation, photography, and short nature walks.",
    highlights: "Waterfalls, nature walks, and photography."
  },
  {
    name: "Tiger Cave",
    distance: "27 km",
    body: "Tiger Cave is known for its unique rock formations that resemble tigers and its adventurous natural setting. Combining geological interest with local charm, it offers visitors an intriguing exploration experience amidst Munnar's scenic landscapes.",
    highlights: "Unique rock formations, geology, and adventure."
  },
  {
    name: "Meesapulimala",
    distance: "38 km",
    body: "Meesapulimala is a premier trekking destination known for its high-altitude grasslands, tea gardens, and panoramic mountain views. The trek offers an unforgettable adventure through diverse landscapes, making it a favorite among outdoor enthusiasts and photographers.",
    highlights: "Trekking and adventure."
  },
  {
    name: "Kundala Lake",
    distance: "39 km",
    body: "Kundala Lake is a serene mountain lake surrounded by green valleys and breathtaking scenery. Visitors can enjoy pedal boats, row boats, and Shikara rides while admiring the tranquil waters. Its peaceful environment and picturesque surroundings make it a favorite photography destination.",
    highlights: "Boating and photo opportunities."
  },
  {
    name: "Lakkam Waterfalls",
    distance: "39 km",
    body: "Lakkam Waterfalls is a charming cascade surrounded by dense forests and unspoiled natural beauty. Popular among trekkers and nature lovers, the falls provide a peaceful setting for relaxation, photography, and enjoying the refreshing atmosphere of Munnar's wilderness.",
    timings: "8:00 AM – 5:00 PM"
  },
  {
    name: "Muniyara Dolmens",
    distance: "54 km",
    body: "Muniyara Dolmens are prehistoric burial chambers dating back to the Megalithic period. These ancient stone structures offer fascinating insights into early human settlements and burial practices, making them an important archaeological and historical attraction near Munnar.",
    highlights: "Archaeological importance and history."
  },
  {
    name: "Thoovanam Waterfalls",
    distance: "58 km",
    body: "Located inside Chinnar Wildlife Sanctuary, it's one of Kerala's most stunning natural cascades formed by the Pambar River.",
    highlights: "Trekking, swimming, and wildlife sightings."
  },
  {
    name: "Vattavada",
    distance: "59 km",
    body: "Known as the 'Vegetable Bowl of Kerala,' Vattavada is famous for its terraced farms and cool climate. Visitors can see apples, strawberries, and plums being cultivated.",
    highlights: "Farming, trekking, and photography."
  },
  {
    name: "Kanthaloor",
    distance: "63 km",
    body: "Known as the 'Fruit City of Kerala,' Kanthaloor produces apples, plums, and peaches at high altitudes. Surrounded by Asia's largest shola forest.",
    highlights: "Fruit farming, shola forests, and scenic drives."
  },
],
};
