// Detail pages for the sights on Explore Munnar, shared by every resort that lists them: the text and photo of each
// place, taken from the Blanket Hotel & Spa website (blanketmunnar.com/best-places-to-visit-in-munnar.php).
import type { SightBlock, SightPage } from "../types";
import topStation from "./images/top-station.jpg";
import gapRoad from "./images/gap-road.jpg";
import chenduvaraiEstate from "./images/chenduvarai-estate.jpg";
import chithirapuram from "./images/chithirapuram.jpg";
import attukadWaterfalls from "./images/attukad-waterfalls.jpg";
import anakkulam from "./images/anakkulam.jpg";
import kolukkumalai from "./images/kolukkumalai.jpg";
import lockhartTeaEstate from "./images/lockhart-tea-estate.jpg";
import teaPlantation from "./images/tea-plantation.jpg";
import perimbankuthuWaterfalls from "./images/perimbankuthu-waterfalls.jpg";
import anakkulamElephantWateringSpot from "./images/anakkulam-elephant-watering-spot.jpg";
import yellapettiEstate from "./images/yellapetti-estate.jpg";
import chinnakanalWaterfalls from "./images/chinnakanal-waterfalls.jpg";
import chenkulamDam from "./images/chenkulam-dam.jpg";
import anayirankalDam from "./images/anayirankal-dam.jpg";
import mattupettyDam from "./images/mattupetty-dam.jpg";
import tataTeaMuseum from "./images/tata-tea-museum.jpg";
import eravikulamNationalPark from "./images/eravikulam-national-park.jpg";
import echoPoint from "./images/echo-point.jpg";
import chinnarWildlifeSanctuary from "./images/chinnar-wildlife-sanctuary.jpg";
import marayoor from "./images/marayoor.jpg";

export const sights: Record<string, SightPage> = {
  "top-station": {
    image: { src: topStation, alt: "Top Station in Munnar, Munnar" },
    title: "Top Station in Munnar",
    description: "Top Station in Munnar offers panoramic views of the Western Ghats, misty valleys, and the rare Neelakurinji blooms.",
    blocks: [
      {
        "t": "p",
        "text": "Top Station is one of Munnar’s most popular tourist attractions. It is situated about 32 km from Munnar and 41 km from Pallivasal and stands at a height of 1700 m above sea level. It is the highest point on the Munnar-Kodaikanal road. Travelers to Munnar make it a point to visit Top Station to enjoy the panoramic view the location offers of the neighboring state of Tamil Nadu. During the Neelakurinji season one can watch the spectacle of this beautiful flower blooming in all its grandeur."
      }
    ],
  },
  "gap-road": {
    image: { src: gapRoad, alt: "Gap Road, Munnar" },
    title: "Gap Road",
    description: "Gap Road in Munnar offers breathtaking valley views, winding mountain paths, and a perfect photo stop en route.",
    blocks: [
      {
        "t": "p",
        "text": "Some places in Munnar you visit; Gap Road you experience. Winding through the high ranges of the Western Ghats along the Munnar–Poopara–Bodimettu stretch, this ribbon of mountain road unfolds through endless tea plantations, mist-filled valleys and cliffs that drop away into a sea of cloud. Locals also call it the Lockhart Gap, after the natural notch between two hills that, from a distance, looks remarkably like a heart. Quieter than Munnar's busier viewpoints, Gap Road is where you slow down, roll the window down and let the cool, tea-scented breeze do the rest."
      },
      {
        "t": "p",
        "text": "What makes Gap Road special is that the journey is the destination. There is no single gate or ticket counter — the magic is spread across every curve, where layers of green hills fade into white mist and the valley floor disappears beneath a soft bed of clouds. It is a favourite with photographers, road-trippers, honeymooners and anyone craving a peaceful escape into nature."
      },
      {
        "t": "h2",
        "text": "Gap Road Munnar at a Glance"
      },
      {
        "t": "ul",
        "items": [
          "Location: Munnar–Poopara–Bodimettu Road, Western Ghats, Idukki, Kerala",
          "Distance from Munnar Town: Approx. 13–15 km (around 30–40 minutes by road)",
          "Known For: Scenic drives, cloud beds, sunrise & sunset views, tea estates",
          "Best Time to Visit: September to March (early mornings & late evenings)",
          "Timings: Open 24 hours (daylight hours recommended)",
          "Entry Fee: Free (no entry charge)",
          "Ideal For: Couples, photographers, nature lovers, road trips"
        ]
      },
      {
        "t": "h2",
        "text": "Why Visit Gap Road?"
      },
      {
        "t": "ul",
        "items": [
          "Cloud-kissed valleys: Watch clouds roll in below you and settle into the valley like a soft white blanket.",
          "Endless tea gardens: Sprawling, manicured estates line both sides of the road in every shade of green.",
          "Sunrise & sunset magic: One of Munnar's finest spots to catch the sky turn gold over the hills.",
          "Less crowded: A calmer, more private alternative to Munnar's busier viewpoints.",
          "A photographer's dream: Mist, light and layered ridgelines that make every shot postcard-worthy."
        ]
      },
      {
        "t": "h2",
        "text": "The Drive: A Ride to Remember"
      },
      {
        "t": "p",
        "text": "The road climbs and curls through the hills, cliffs rising on one side and deep, misty valleys falling away on the other. Cool winds carry the scent of fresh tea leaves and wildflowers, and around every bend the view resets — a distant waterfall, a tea-picker at work, a wall of cloud spilling over a ridge. Take it slow, stop often at the safe pull-over points, and let the scenery breathe. Many travellers set aside a half-day to enjoy the drive properly, with a flask of hot tea and time to simply stand and stare."
      },
      {
        "t": "h2",
        "text": "Gap Road vs Lockhart Gap View"
      },
      {
        "t": "p",
        "text": "Visitors often ask about the difference, so here it is in simple terms. Gap Road is the scenic route itself — the entire stretch of tea-clad mountain road where the views change as you drive. Lockhart Gap View is a specific viewpoint along the way, sitting in the gap between two hills, offering a near 360-degree panorama of fog-covered valleys and estates. A nearby rock cave, known locally as Malayil Kallan Guha, adds a touch of legend to the spot. Together, the road and the viewpoint make for one complete, unforgettable outing."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Gap Road"
      },
      {
        "t": "p",
        "text": "The sweet spot is September to March, when skies are clear, the air is crisp and the greenery is at its freshest. Time your trip for the early morning to catch the famous cloud beds settling in the valley, or for late evening to watch a glowing sunset over the tea hills. The monsoon (June to August) transforms the landscape into a lush, dramatic green and keeps the nearby waterfalls full — just be ready for sudden mist, rain and slippery roads, and drive with extra care."
      },
      {
        "t": "h2",
        "text": "Things to Do at Gap Road"
      },
      {
        "t": "ul",
        "items": [
          "Scenic drive & photography — the headline experience, best at golden hour.",
          "Cloud-bed and sunrise watching from the open viewpoints.",
          "Tea-garden walks through the estates (stick to permitted paths and respect the plants).",
          "Bird watching — the surrounding forests are alive with Western Ghats birdlife.",
          "Short treks and nature walks for those who want to stretch their legs.",
          "Roadside snacking — grab hot corn or local tea from small vendors along the way."
        ]
      },
      {
        "t": "h2",
        "text": "How to Reach Gap Road Munnar"
      },
      {
        "t": "p",
        "text": "By Road: Gap Road is about 13–15 km from Munnar town, an easy 30–40 minute drive by car or taxi along the Munnar–Poopara route. A private cab or self-drive is the most comfortable option, as public buses are limited on this stretch."
      },
      {
        "t": "p",
        "text": "By Air: The nearest airport is Cochin International Airport (Nedumbassery), roughly 110 km away — about a 4 to 4.5 hour scenic drive to Munnar."
      },
      {
        "t": "p",
        "text": "By Rail: The closest major railheads are Aluva (∼110 km) and Ernakulam (∼130 km), both well connected to taxis and buses heading up to Munnar."
      },
      {
        "t": "p",
        "text": "Staying with us at Blanket Hotel & Spa? Our front desk is glad to arrange a comfortable cab or a guided Munnar sightseeing trip, so you can enjoy the views while someone else handles the winding roads."
      },
      {
        "t": "h2",
        "text": "Nearby Attractions"
      },
      {
        "t": "ul",
        "items": [
          "Lockhart Gap View — the signature panoramic viewpoint along the road.",
          "Anayirangal Dam — a tranquil reservoir ringed by tea estates and forest.",
          "Periyakanal / Power House Waterfalls — cascades that come alive in the rains.",
          "Rock Cave (Malayil Kallan Guha) — a local legend tucked near the viewpoint.",
          "Mattupetty Dam, Echo Point & Eravikulam National Park — classic Munnar stops to pair with your trip."
        ]
      },
      {
        "t": "h2",
        "text": "Travel Tips"
      },
      {
        "t": "ul",
        "items": [
          "Carry a light jacket — the breeze turns chilly at dawn and dusk.",
          "Start early to catch the morning mist and beat the midday haze.",
          "Keep your camera or phone fully charged for the panoramas.",
          "Drive slowly on sharp bends and never stop on blind curves.",
          "Carry water and snacks, as shops along the route are few.",
          "Watch for wildlife — wild elephants occasionally cross this stretch, so stay alert and never feed or approach them.",
          "Take your litter back with you and help keep the tea country pristine."
        ]
      },
      {
        "t": "h2",
        "text": "Where to Stay Near Gap Road"
      },
      {
        "t": "p",
        "text": "For the most relaxed Gap Road experience, base yourself at Blanket Hotel & Spa in Munnar. Wake up to misty hills, set out for a sunrise drive, and return to warm hospitality, soothing spa treatments and fine dining. Our team can plan your Gap Road outing alongside the best of Munnar's sightseeing, so every moment of your hill-station holiday is effortless."
      },
      {
        "t": "h2",
        "text": "Frequently Asked Questions"
      },
      {
        "t": "q",
        "text": "Where is Gap Road located in Munnar?"
      },
      {
        "t": "p",
        "text": "Gap Road runs along the Munnar–Poopara–Bodimettu stretch in the Western Ghats, about 13–15 km from Munnar town in Idukki district, Kerala."
      },
      {
        "t": "q",
        "text": "Is there any entry fee for Gap Road?"
      },
      {
        "t": "p",
        "text": "No. Gap Road is a public scenic route with no entry fee, and it can be enjoyed at any time of day."
      },
      {
        "t": "q",
        "text": "What is the best time to visit Gap Road?"
      },
      {
        "t": "p",
        "text": "September to March offers the clearest weather. Visit early in the morning for cloud beds or in the late evening for stunning sunsets."
      },
      {
        "t": "q",
        "text": "What is the difference between Gap Road and Lockhart Gap?"
      },
      {
        "t": "p",
        "text": "Gap Road is the scenic drive itself, while Lockhart Gap is a specific viewpoint along the road known for its heart-shaped gap and panoramic valley views."
      },
      {
        "t": "q",
        "text": "Is Gap Road safe to visit?"
      },
      {
        "t": "p",
        "text": "Yes, it is safe when you drive carefully, especially in the monsoon when roads can be misty and slippery. Stay alert for occasional wildlife crossings."
      },
      {
        "t": "q",
        "text": "How far is Gap Road from Blanket Hotel & Spa?"
      },
      {
        "t": "p",
        "text": "It is a short, scenic drive from our property, and our team is happy to arrange a cab or guided sightseeing trip for you."
      }
    ],
  },
  "chenduvarai-estate": {
    image: { src: chenduvaraiEstate, alt: "Chenduvarai Estate, Munnar" },
    title: "Chenduvarai Estate",
    description: "The Chendavurai Estate with a total tea cultivation area of 1290 hectares, covers an area of 3930 hectares, and comprises of the erstwhile four estates.Chundavurrai, Kundaly, Chittavurrai and Yellapatty,",
    blocks: [
      {
        "t": "p",
        "text": "The Chundavurrai Estate with a total tea cultivation area of 1290 hectares, covers an area of 3930 hectares, and comprises of the erstwhile four estates i.e., Chundavurrai, Kundaly, Chittavurrai and Yellapatty, commonly known as the Top Station estates. Situated between the border of Tamil Nadu and Kerala at a distance of 36 kilometers from Pallivasal, three of its tea fields are located in Tamil Nadu. It was via Bodinayakanur that the pioneer planters came to this district and reached Top station to start plantations in this area. In the past there was a Light Railway and later a Ropeway that was used as men means to transport materials and labour from Munnar to this estate> the end of the ropeway station ended up being called Top Station."
      }
    ],
  },
  "chithirapuram": {
    image: { src: chithirapuram, alt: "Chithirapuram, Munnar" },
    title: "Chithirapuram",
    description: "Chithirapuram is a serene hill town in Munnar known for tea gardens, colonial charm, and scenic views. -",
    blocks: [
      {
        "t": "p",
        "text": "Chithirapuram holds a special place in the hearts of the people of Munnar, owing to the Pallivasal Hydel Power Project, which is the first hydroelectric project in Kerala. What travelers from the city find most appealing about Chithirapuram is the old world charm that it exudes. A land that has remained stuck in a different era. The region is home to lush green tea plantations, waterfalls and winding roads that are perfect for cycling enthusiasts."
      }
    ],
  },
  "attukad-waterfalls": {
    image: { src: attukadWaterfalls, alt: "Attukad Waterfalls Munnar – Nature's Paradise Near Blanket Hotel & Spa, Munnar" },
    title: "Attukad Waterfalls Munnar – Nature's Paradise Near Blanket Hotel & Spa",
    description: "Attukad is a panoramic landscape that is blessed with the mystical Attukad waterfalls with scenic forests and tea plantations",
    blocks: [
      {
        "t": "p",
        "text": "Attukad is a Malayalam word that means “the land of waterfalls”. This location has been a favorite picnic spot for locals for many years. Today, it is one of the most visited natural attractions near Munnar, drawing tourists, honeymooners, and trekkers.In the last few decades, with the growth of Munnar as a hill station, Attukad Waterfalls became one of the most visited tourist spots. Travelers are drawn to its combination of gushing waterfalls, trekking trails, and misty landscapes.."
      },
      {
        "t": "p",
        "text": "Attukad Waterfalls, sometimes spelled Atukkad Waterfalls, is one of the most charming natural attractions in Munnar. Hidden amidst thick jungles and tea plantations, it offers a refreshing break from city life. The sound of gushing water, misty valleys, and endless greenery make it a paradise for travelers. Located between Munnar and Pallivasal at an altitude of 5,578 feet above sea level, Attukad is a panoramic landscape that is blessed with the mystical Attukad waterfalls with scenic forests and tea plantations for company. At the junction in front of the Pallivasal tea factory, a narrow routed road slopes down between tea bushes into a little valley. Drive a little distance down this road and the water falls are visible down below snaking through the rocks. To see the Attukad in its true mystical glory, one would have to visit the region during the monsoons (rainy season). Blanket Hotel & Spa -Luxury Resorts in Munnar is located near Attukkad Waterfalls in Munnar, Kerala. The hotel offers a serene and scenic location, with views of the lush greenery and the waterfalls nearby, making it a popular spot for tourists looking to experience the beauty of nature."
      },
      {
        "t": "h2",
        "text": "How to Reach Attukad Waterfalls"
      },
      {
        "t": "h3",
        "text": "By Road from Munnar Town"
      },
      {
        "t": "ul",
        "items": [
          "Attukad Waterfalls is located about 9 km from Munnar town.",
          "Take the Munnar - Pallivasal road, which passes through scenic tea plantations and rolling hills",
          "The roads are narrow and winding, but the drive offers breathtaking views of valleys and greenery."
        ]
      },
      {
        "t": "h3",
        "text": "By Car / Taxi"
      },
      {
        "t": "ul",
        "items": [
          "Taxis and auto-rickshaws are available from Munnar town to Attukad..",
          "If you are staying at Blanket Hotel & Spa, the waterfalls are very close, and the resort can arrange transportation."
        ]
      },
      {
        "t": "h3",
        "text": "By Bus"
      },
      {
        "t": "ul",
        "items": [
          "Local buses from Munnar towards Pallivasal or Chithirapuram pass through the nearby areas.",
          "However, buses may not drop you right at the entrance, so you might need a short walk."
        ]
      },
      {
        "t": "h3",
        "text": "Things to Do at Attukad Waterfalls"
      },
      {
        "t": "ul",
        "items": [
          "Trekking: The hills around the waterfalls have trekking trails, perfect for adventure lovers..",
          "Nature Walks: Explore the tea plantations and forests nearby.",
          "Picnics: The area is a great picnic spot for families..",
          "Photography: Capture misty waterfalls, tea estates, and local village life",
          "Bird Watching: Many migratory and native birds can be spotted here."
        ]
      },
      {
        "t": "h3",
        "text": "Best Time to Visit Attukad"
      },
      {
        "t": "ul",
        "items": [
          "Monsoon (June–September): The waterfalls are in full flow, creating a dramatic and powerful sight...",
          "Winter (October–February): Cool and pleasant, perfect for trekking and sightseeing.",
          "Summer (March–May): The waterfall flow reduces, but the area remains scenic and calm."
        ]
      },
      {
        "t": "h3",
        "text": "Resorts Near Attukad Waterfalls"
      },
      {
        "t": "p",
        "text": "If you are searching for the best Attukad Waterfalls resort, then Blanket Hotel & Spa is the ultimate choice. Located close to the waterfalls, it offers:"
      },
      {
        "t": "ul",
        "items": [
          "Luxury rooms and suites with stunning waterfall and valley views..",
          "Guided nature walks and activities for guests",
          "Spa, wellness, and fine dining experiences."
        ]
      },
      {
        "t": "h3",
        "text": "Entry and Facilities"
      },
      {
        "t": "ul",
        "items": [
          "Entry Fee: Free (no official ticket required)",
          "Timings: Open all year, but best visited between 8 AM – 6 PM.",
          "Facilities: Small local shops nearby sell tea, snacks, and refreshments."
        ]
      }
    ],
  },
  "anakkulam": {
    image: { src: anakkulam, alt: "Anakkulam, Munnar" },
    title: "Anakkulam",
    description: "The place got its name from this river where elephants come to take bath",
    blocks: [
      {
        "t": "p",
        "text": "Anakulam is a small Village/Hamlet in Devikulam Block in Idukki District of Kerala State, India. It comes under Mankulam Panchayath. It belongs to Central Kerala Division. Bordered by tribal villages and vast forest ranges. Main attraction of Anakaulam is 2 rivers and hidden waterfalls in Valley. When we walk through river side we can here the gurgling sound of the water and its thunderous roar echoing through the mountain. Anakulam River and (Nallathani River)Canals originating from Nallathani Mountains flow through the heart of Anakulam and will get disposed to Boothathankettu Reservoir. The place got its name from this river where elephants come to take bath"
      }
    ],
  },
  "kolukkumalai": {
    image: { src: kolukkumalai, alt: "Kolukumalai Munnar, Munnar" },
    title: "Kolukumalai Munnar",
    description: "Kolukkumalai in Munnar is home to the world’s highest tea plantation, offering stunning sunrise views and rugged treks.",
    blocks: [
      {
        "t": "p",
        "text": "It’s a small fairy tale like village/hamlet in Bodinayakanur Taluk in the Theni district of the Indian state of Tamil Nadu bordering Idukki district of Kerala. It is home to the highest tea plantations in the world with the tea grown here possessing a special flavour and freshness because of the high altitude. Kolukkumalai is about 7,130 feet (2,170 m) above sea level and lies some 37 kilometers from Munnar. The hill top village is accessible only by jeep due to rugged terrain and rain drenched roads leading to this village."
      }
    ],
  },
  "lockhart-tea-estate": {
    image: { src: lockhartTeaEstate, alt: "Lockhart Tea Estate Munnar, Munnar" },
    title: "Lockhart Tea Estate Munnar",
    description: "Lockhart Tea Estate in Munnar offers scenic tea gardens, factory tours, and a glimpse into colonial-era tea production.",
    blocks: [
      {
        "t": "p",
        "text": "Located in Munnar and 14km away from Pallivasal, The Lockhart Tea Estate was originally constructed in 1936. The Lockhart Tea Museum was opened to the public on 22 January 2014. The museum is part of the Lockhart Estate, which is one of the oldest tea plantations in Munnar. The estate was established by Baron John Von Rosenberg and his son, Baron George Otto Von Rosenberg in 1879. Initially they planted cinchona then coffee and later turned to and settled with tea."
      },
      {
        "t": "p",
        "text": "The Lockhart Tea factory produces about 20 million kilograms of tea annually and is owned by Harrison Malayalam Limited, one of South India’s largest tea cultivators and exporters."
      }
    ],
  },
  "tea-plantation": {
    image: { src: teaPlantation, alt: "Tea Plantation, Munnar" },
    title: "Tea Plantation",
    description: "Tea plantations look like a huge forest made up of small trees that rarely reach above 1.5m in height",
    blocks: [
      {
        "t": "p",
        "text": "Tea plantations look like a huge forest made up of small trees that rarely reach above 1.5m in height. When their trunks are thick and gnarled, they show that their age is much greater than their small size would suggest. Pruned and shaped by man over 50 or so years, the tea plants become real dwarf-trees and form strange plantations, a mixture of massive green covers and miniature forests. It is a hardy plant able to withstand cold winters and has an economic life of at least 100 years.Regular pruning keeps its height to a more manageable 4 to 5 feet tall. It has an economic life of 40 years with regular pruning and plucking."
      }
    ],
  },
  "perimbankuthu-waterfalls": {
    image: { src: perimbankuthuWaterfalls, alt: "Perimbankuthu Waterfalls, Munnar" },
    title: "Perimbankuthu Waterfalls",
    description: "The perimbanKuthu Waterfalls is located at Anakkulam mankulam near Munnar and 43 km from Pallivasal",
    blocks: [
      {
        "t": "p",
        "text": "The perimbanKuthu Waterfalls is located at Anakkulam mankulam near Munnar and 43 km from Pallivasal. The falls is surrounded by bamboo forest in one side which elephants frequent and rubber plantations on the other. It looks majestic and elegant."
      }
    ],
  },
  "anakkulam-elephant-watering-spot": {
    image: { src: anakkulamElephantWateringSpot, alt: "Anakkulam Munnar, Munnar" },
    title: "Anakkulam Munnar",
    description: "Anakulam is a small Village/Hamlet in Devikulam Block in Idukki District of Kerala State, India.",
    blocks: [
      {
        "t": "p",
        "text": "As the name suggests, this is where the elephants come to drink water. It is a ghat on nallathanniyar stream 04km away from Mankulam and 48km away from Pallivasal. The western side of stream is a forest and herds of wild elephant are seen to come and use this spot as a watering hole at least here times a day. So the chances of wild elephant sightings are very high at this spot which is visible from the road."
      }
    ],
  },
  "yellapetti-estate": {
    image: { src: yellapettiEstate, alt: "Yellapetty Estate – The “Last Village” of Munnar, Munnar" },
    title: "Yellapetty Estate – The “Last Village” of Munnar",
    description: "Yellapetty is a small village located about 36km from Pallivasal at the border of Kerala and Tamil Nadu.",
    blocks: [
      {
        "t": "p",
        "text": "Hidden in the serene hills of Munnar lies Yellapetty, a charming estate that perfectly captures the essence of life amidst nature. The name “Yellapetty” comes from Tamil, where Yella means “last” or “final” and petty means “village.” True to its name, Yellapetty is often referred to as the “last estate,” sitting gracefully on the border between Kerala and Tamil Nadu in the majestic Western Ghats."
      },
      {
        "t": "h2",
        "text": "Where Scenic Beauty Meets Simplicity"
      },
      {
        "t": "p",
        "text": "Yellapetty is a small yet picturesque village, embraced by rolling tea plantations, lush fields, and mist-kissed valleys. Its hills lie along the route to the famous Top Station, the highest point in Munnar on the Munnar–Kodaikanal road. The 35-kilometre drive to Yellapetty is an experience in itself — an hour-long journey through velvety tea gardens, winding roads, and tranquil waters of Kundala and Mattupetty dams."
      },
      {
        "t": "p",
        "text": "The village landscape is a beautiful mix of vibrant farmlands and pristine tea estates. Here, you’ll find humble worker quarters, places of worship, and a government school that serves the local community. Agriculture thrives in this fertile region, with farmers growing potatoes, carrots, cabbage, and butter beans. Traditional plowing with cattle still continues, giving the place a timeless rural charm."
      },
      {
        "t": "h2",
        "text": "A Trekker’s Paradise"
      },
      {
        "t": "p",
        "text": "Yellapetty is not just a feast for the eyes; it’s a haven for adventurers. The estate’s location amidst verdant valleys, sweeping tea plantations, and rugged mountain trails makes it a trekking paradise. Whether you’re an avid hiker or someone seeking a quiet escape into nature, the trails here reward you with panoramic views of the Western Ghats, misty slopes, and vibrant countryside scenes."
      },
      {
        "t": "h2",
        "text": "Why Visit Yellapetty Estate"
      },
      {
        "t": "ul",
        "items": [
          "Border Beauty: Standing at the threshold of Kerala and Tamil Nadu, Yellapetty offers an enchanting blend of cultures, landscapes, and traditions.",
          "Tea Plantation Trails: Stroll or trek through the emerald tea gardens and soak in the aroma of fresh leaves.",
          "Valley Views & Farms: Enjoy the sweeping valley vistas and explore fields rich with seasonal crops.",
          "Peaceful Ambiance: Far from the usual tourist bustle, Yellapetty promises calmness and connection with nature."
        ]
      },
      {
        "t": "h2",
        "text": "A Memorable Journey"
      },
      {
        "t": "p",
        "text": "The trip to Yellapetty is as rewarding as the destination itself. As you ascend through winding paths lined with tea bushes, cross sparkling streams, and gaze at mist-laden peaks, every turn feels like a postcard brought to life. It’s a perfect getaway for nature lovers, trekkers, photographers, and anyone who wants to experience the raw beauty of Munnar."
      },
      {
        "t": "p",
        "text": "Yellapetty Estate is more than just a place — it’s an experience where the harmony of tea gardens, farmlands, and mountain breezes makes every visit unforgettable. Whether you’re here for trekking, photography, or simply to breathe in the calm of the Western Ghats, this “last village” will leave you with memories that linger long after you leave."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Yellapetty Estate"
      },
      {
        "t": "ul",
        "items": [
          "September to May is the ideal time, when the weather is cool and skies are clear.",
          "The post-monsoon season (September–November) is especially beautiful with fresh greenery.",
          "Early mornings are best for tea plantation walks and photography."
        ]
      },
      {
        "t": "p",
        "text": "For the best experience, visit during winter or post-monsoon when the landscape is at its most vibrant."
      },
      {
        "t": "h2",
        "text": "How to Reach Yellapetty Estate"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Yellapetty is about 30 km from Munnar town. Taxis and jeeps are available, and the route offers panoramic views of hills, tea estates, and valleys. tea gardens and forests.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest major railway station is Aluva (120 km), connected to major cities of Kerala."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (125 km), from where taxis can be hired to Munnar and onward to Yellapetty."
        ]
      },
      {
        "t": "h3",
        "text": "Attractions Within 10 km of Yellapetty Estate"
      },
      {
        "t": "ul",
        "items": [
          "Top Station (8 km) – Offers panoramic views of the Western Ghats and the Theni Valley.",
          "Kundala Lake (10 km) – Known for boating and its scenic, misty backdrop.",
          "Echo Point (9 km) – Famous for its natural echo phenomenon.",
          "Tea Plantations & Viewpoints (within estate area) – Perfect for photography and nature walks."
        ]
      }
    ],
  },
  "chinnakanal-waterfalls": {
    image: { src: chinnakanalWaterfalls, alt: "Chinnakanal Waterfalls – The Powerhouse of Munnar’s Natural Beauty, Munnar" },
    title: "Chinnakanal Waterfalls – The Powerhouse of Munnar’s Natural Beauty",
    description: "chinnakanal Munnar.Chinnakanal is located 25km away from Pallivasal at Kerala Tamil Nadu border",
    blocks: [
      {
        "t": "p",
        "text": "Nestled amidst the misty hills of Munnar, Chinnakanal Waterfalls, also known as Powerhouse Waterfalls, is one of Kerala’s most enchanting natural attractions. Situated about 17 km from Munnar on the Munnar–Thekkady highway and roughly 1 km off National Highway 49, this spectacular cascade is a must-visit stop for anyone exploring the region."
      },
      {
        "t": "h3",
        "text": "A Blend of Beauty and Legend"
      },
      {
        "t": "p",
        "text": "The waterfall draws its life from the serene Devikulam Lake (Sita Devi Kulam) in Devikulam Village. According to local legend, Goddess Sita, the consort of Lord Rama, once bathed in these mineral-rich waters, blessing them with curative properties. Even today, the lake and the waterfall remain unspoiled havens for nature lovers."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Chinnakanal Waterfalls"
      },
      {
        "t": "ul",
        "items": [
          "June to September (Monsoon): The waterfall is at its most powerful, gushing with water and surrounded by greenery. Best time for nature photography.",
          "October to February (Winter): Pleasant weather with moderate flow, making it a great time for sightseeing and picnics.",
          "March to May (Summer): Water flow reduces, but the surrounding tea gardens make the place scenic."
        ]
      },
      {
        "t": "p",
        "text": "For the most breathtaking view, visit during or just after the monsoon season."
      },
      {
        "t": "h2",
        "text": "What to Expect"
      },
      {
        "t": "p",
        "text": "Plunging nearly 2,000 metres down a rugged rock face, the falls create a mesmerising sight framed by mist and cool mountain breezes. Adventurous visitors can trek down to the base and take a refreshing dip in the natural pool – a truly memorable experience during a Munnar holiday. Weekends can get crowded, so for a quieter, more serene experience, plan an early visit on a weekday."
      },
      {
        "t": "p",
        "text": "Chinnakanal (Powerhouse) Waterfalls is not just a picturesque stopover but a refreshing escape steeped in myth and surrounded by Kerala’s pristine wilderness. Whether you’re on your way from Munnar to Thekkady or simply seeking a peaceful nature retreat, this waterfall promises moments of calm, adventure, and timeless charm."
      },
      {
        "t": "h2",
        "text": "How to Reach Chinnakanal Waterfalls"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Chinnakanal is around 16 km from Munnar town on the Munnar–Thekkady highway. Taxis, private cars, and local buses are availabl"
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Aluva (approx. 120 km) and Ernakulam (approx. 130 km). From there, taxis and buses connect to Munnar and then Chinnakanal."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (COK), about 120 km away. From the airport, taxis and buses are available to Munnar."
        ]
      },
      {
        "t": "h2",
        "text": "Things to Do at Chinnakanal Waterfalls"
      },
      {
        "t": "ul",
        "items": [
          "Sightseeing & Photography: Capture the falls with the tea gardens and hills as the backdrop.",
          "Nature Walks: Explore the surrounding tea plantations and enjoy the misty weather.",
          "Birdwatching: Spot native birds in the forests around the waterfall.."
        ]
      },
      {
        "t": "h2",
        "text": "Nearby Attractions Within 10 km of Chinnakanal Waterfalls"
      },
      {
        "t": "ul",
        "items": [
          "Anayirankal Dam (Approx. 7 km) – A serene reservoir surrounded by tea estates, famous for boating and elephant sightings.",
          "Lockhart Gap Viewpoint (Approx. 8 km) – Known for panoramic views of valleys, especially during sunrise and sunset.",
          "Tea Plantations of Chinnakanal (Within 5 km) – Walk through sprawling tea gardens and learn about tea processing..",
          "Power House Hill (Approx. 9 km) – A scenic high-altitude spot offering views of the surrounding mountains and forests."
        ]
      }
    ],
  },
  "chenkulam-dam": {
    image: { src: chenkulamDam, alt: "Discover the Tranquil Charm of Sengulam (Chenkulam) Dam, Munnar, Munnar" },
    title: "Discover the Tranquil Charm of Sengulam (Chenkulam) Dam, Munnar",
    description: "The Sengulam dam is located about 13 Km away from Pallivasal. Fantastic views make it a wonderful photo point. It is part of the Sengulam Hydroelectric Project under kerala Govt",
    blocks: [
      {
        "t": "p",
        "text": "Tucked away in the lush hills of Idukki, Sengulam, also known as Chenkulam, is a serene getaway just 15 km from Munnar. Chenkulam, derives its name from the naturally red pond (“chengu” meaning red, “kulam” meaning pond) that once existed here. Today, this peaceful spot in Idukki is home to the Sengulam Dam and Hydroelectric Project, built as a balancing reservoir using tailwater from the Pallivasal Power Station."
      },
      {
        "t": "p",
        "text": "Built as part of the Chenkulam Hydroelectric Project, the dam collects tailwater from the Pallivasal power station. The water is stored in a small reservoir and channelled through tunnels and penstock pipes to generate 51.2 MW of electricity — a fine example of nature and technology coexisting in harmony."
      },
      {
        "t": "p",
        "text": "Beyond its power-generation role, the dam has become a favourite destination for travellers seeking tranquillity. Managed by the Kerala Hydel Tourism Centre, Sengulam offers:"
      },
      {
        "t": "ul",
        "items": [
          "Boating Adventures – Glide across the calm waters on a speedboat, pedal boat, or a spacious pontoon for a relaxed cruise",
          "Stunning Vistas – Enjoy panoramic views of the surrounding hills, including Letchmi Hills and the majestic Chokkan Mudi peak.",
          "Leisure & Relaxation – Unwind at the nearby park, savour a picnic with your family, or indulge in a soothing fish spa.",
          "Location: Vellathooval panchayat, Idukki district, around 15 km from Munnar",
          "Timings: 9:00 a.m.–5:00 p.m. (last boating entry around 4:30 p.m.)",
          "Fees: Entry ₹20 per person"
        ]
      },
      {
        "t": "p",
        "text": "Boating rates range from ₹400 for pedal boats to ₹1,100 for a 15-minute speedboat ride."
      },
      {
        "t": "h2",
        "text": "How to Reach Sengulam Dam"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Sengulam Dam is located around 15 km from Munnar town. Visitors can hire a taxi, rent a car, or use local transport to reach the site. The drive offers scenic views of tea gardens and hills along the way.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway station is Aluva (110 km), well-connected to major Kerala cities."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "Cochin International Airport (110 km) is the closest airport, from where taxis and buses are available to Munnar."
        ]
      },
      {
        "t": "h3",
        "text": "Attractions Within 10 km of Sengulam Dam"
      },
      {
        "t": "ul",
        "items": [
          "Kundala Lake (3 km) – Famous for pedal boating and stunning natural scenery.",
          "Mattupetty Dam (7 km) – A popular spot for boating and picnics amidst lush hills.",
          "Echo Point (8 km) – Known for its unique echo phenomenon and serene surroundings..",
          "Top Station (10 km) – Offers panoramic views of the Western Ghats and valleys.",
          "Kundala Tea Plantations (within 5 km) – Ideal for a peaceful stroll amidst greenery."
        ]
      },
      {
        "t": "p",
        "text": "If you’re looking to escape Munnar’s crowds, Sengulam Dam is an ideal retreat. Whether you’re here for a peaceful picnic, thrilling boat rides, or to simply soak in the pristine mountain scenery, this hidden gem promises a refreshing experience in the lap of nature."
      }
    ],
  },
  "anayirankal-dam": {
    image: { src: anayirankalDam, alt: "Anayirankal Dam – A Tranquil Escape Near Munnar, Munnar" },
    title: "Anayirankal Dam – A Tranquil Escape Near Munnar",
    description: "Tourist can catch sightings of the elephant herds that come down to the lake from the nearby forests.",
    blocks: [
      {
        "t": "p",
        "text": "Nestled just 28 km from Munnar, Anayirankal Dam is one of Idukki’s most picturesque getaways. Located close to the famous Chinnakanal (Powerhouse) Waterfalls, this hydroelectric dam and its serene reservoir are surrounded by undulating tea plantations, lush evergreen forests, and the breathtaking Anayirankal Lake."
      },
      {
        "t": "p",
        "text": "Vast stretches of tea gardens, mostly owned by the Tata Tea group’s Kannan Devan plantations, spread across the slopes like a velvety green carpet, creating a truly enchanting sight. The tranquil ambiance and cool mountain air make it an ideal picnic spot for travelers seeking a peaceful retreat."
      },
      {
        "t": "p",
        "text": "The name Anayirankal comes from the Malayalam words Ana (elephant) and Irangal (coming down). True to its name, herds of wild elephants often descend to the lake to drink water — a magical moment for wildlife lovers and photographers."
      },
      {
        "t": "h2",
        "text": "Activities & Attractions"
      },
      {
        "t": "ul",
        "items": [
          "Boating on the reservoir: Choose between speedboats and pontoon boats to glide across the calm waters, explore the forest-fringed banks, and maybe spot elephants or other wildlife.",
          "Family-friendly park: A small, well-maintained park near the dam offers a safe space for children to play, making it a great choice for family outings.",
          "Nature photography: With its mirror-like lake, rolling tea hills, and wildlife sightings, Anayirankal is a dream destination for photographers."
        ]
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Anayirankal Dam"
      },
      {
        "t": "ul",
        "items": [
          "September to February (Winter): The most pleasant time, with cool weather and clear skies. Perfect for sightseeing, photography, and spotting elephants.",
          "March to May (Summer): Days are warmer but still comfortable. A good time to enjoy boating and plantation walks.",
          "June to August (Monsoon): The dam overflows with lush greenery, mist, and waterfalls. However, heavy rains may restrict outdoor activities."
        ]
      },
      {
        "t": "p",
        "text": "For the best experience, visit during winter or post-monsoon when the landscape is at its most vibrant."
      },
      {
        "t": "h2",
        "text": "How to Reach Anayirankal Dam"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "The dam is well-connected by road. It lies about 22 km from Munnar town on the Munnar–Thekkady route. You can hire a cab, take a local bus, or drive through the scenic tea gardens and forests.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Aluva (approx. 120 km) and Ernakulam (approx. 130 km). From there, cabs and buses are available to reach Munnar and onward to Anayirankal."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (COK), around 120 km away. From the airport, you can take a taxi or bus to Munnar."
        ]
      },
      {
        "t": "h3",
        "text": "Nearby Attractions Within 10 km of Anayirankal Dam"
      },
      {
        "t": "ul",
        "items": [
          "Lockhart Tea Estate (Approx. 5 km) – A historic tea estate where visitors can take guided plantation walks and explore the tea museum.",
          "Lockhart Gap Viewpoint (Approx. 7 km) – Offers stunning views of misty valleys and rolling hills, especially beautiful during sunrise and sunset.",
          "Power House Waterfalls (Approx. 9 km) – A refreshing natural waterfall located on the Munnar–Thekkady road..",
          "Kolukkumalai Tea Estate (Approx. 10 km) – Known as the highest tea plantation in the world, famous for its organic tea and breathtaking sunrise views."
        ]
      }
    ],
  },
  "mattupetty-dam": {
    image: { src: mattupettyDam, alt: "Mattupetty Dam & Lake, Munnar, Munnar" },
    title: "Mattupetty Dam & Lake, Munnar",
    description: "Mattupetty Dam in Munnar is a scenic spot offering boating, lush green views, and a peaceful lakeside retreat.",
    blocks: [
      {
        "t": "h2",
        "text": "– A Scenic Retreat in Kerala’s Hills"
      },
      {
        "t": "p",
        "text": "Mattupetty, one of the most popular attractions in Munnar, is renowned for its serene landscapes, shimmering lake, and fascinating history. The name “Mattupetty” (originally Madupetty) is derived from Tamil words – Madu meaning “cattle” and petty meaning “village.”"
      },
      {
        "t": "p",
        "text": "The highlight of Mattupetty is the Mattupetty Dam, a storage concrete gravity dam constructed in the late 1940s under the Pallivasal Hydroelectric Project. Spanning an area of 105 sq. km, this dam was built for water conservation and hydroelectricity generation. Today, it also serves as a popular sightseeing spot, attracting nature lovers, photographers, and adventure seekers."
      },
      {
        "t": "h2",
        "text": "Mattupetty Lake – A Haven of Tranquility"
      },
      {
        "t": "p",
        "text": "Nestled at an altitude of 1,700 meters, the Mattupetty Lake lies in the heart of rolling hills, lush tea gardens, and dense Shola forests. The still waters of the lake beautifully reflect the surrounding greenery, offering visitors an unforgettable view of Kerala’s Western Ghats. The calm ambience makes it an ideal destination for couples, families, and solo travellers looking to unwind in nature’s embrace."
      },
      {
        "t": "h2",
        "text": "Activities for tourists at Mattupetty"
      },
      {
        "t": "ul",
        "items": [
          "Boating: Choose from pedal boats, rowboats, motorboats, or thrilling speedboats operated by the District Tourism Promotion Council of Idukki (Munnar). Cruising through the calm waters is a must-try experience.",
          "Trekking: The surrounding Shola forests offer excellent trekking trails for adventure enthusiasts and wildlife photographers.",
          "Picnicking & Photography: Enjoy a peaceful picnic by the lakeside or capture postcard-perfect photos of the verdant hills, pristine water, and tea plantations."
        ]
      },
      {
        "t": "h2",
        "text": "Accessibility and Location"
      },
      {
        "t": "p",
        "text": "Mattupetty is located just 13 km from Munnar town and 18 km from Blanket Hotel and Spa, Munnar, making it an easy getaway for visitors staying at luxury resorts nearby. The pleasant drive through tea estates and misty hills enhances the charm of the trip."
      },
      {
        "t": "h3",
        "text": "Best Time to Visit Mattupetty Dam"
      },
      {
        "t": "ul",
        "items": [
          "September to May is the best season, as the weather is cool and pleasant.",
          "The post-monsoon months (September–November) are especially charming, with the reservoir full and the surroundings lush green.",
          "Early morning and late evening provide the best views and photo opportunities"
        ]
      },
      {
        "t": "h2",
        "text": "How to Reach Mattupetty Dam"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Mattupetty Dam is just 13 km from Munnar town. You can reach it by car, taxi, or local jeeps. The drive itself is a treat, offering stunning views of tea gardens and valleys.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway station is Aluva (around 110 km), connected to major cities in Kerala."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (approx. 110 km). From there, taxis and buses are available to Munnar."
        ]
      },
      {
        "t": "h3",
        "text": "Attractions Within 10 km of Mattupetty Dam"
      },
      {
        "t": "ul",
        "items": [
          "Echo Point (6 km) – Famous for its natural echo phenomenon and beautiful lake views.",
          "Kundala Lake (9 km) – A scenic spot offering boating amidst misty hills",
          "Top Station (10 km) – A viewpoint with panoramic vistas of the Western Ghats..",
          "Kundala Tea Plantations (within 7 km) – Perfect for a walk through lush greenery.",
          "Photo Point (3 km) – A picturesque spot ideal for photography amidst tea gardens."
        ]
      }
    ],
  },
  "tata-tea-museum": {
    image: { src: tataTeaMuseum, alt: "Kannan Devan Tea Museum, Munnar, Munnar" },
    title: "Kannan Devan Tea Museum, Munnar",
    description: "The museum keeps intact the history of tea plantation in Munnar, India, and all over the world. Photographs, curios, and machineries pertaining to the tea industry are highlighted at the museum",
    blocks: [
      {
        "t": "h2",
        "text": "– A Journey through the Legacy of Tea"
      },
      {
        "t": "p",
        "text": "Munnar, Kerala’s most famous hill station, is synonymous with rolling tea plantations, cool mountain breezes, and mist-draped valleys. Amidst this lush landscape lies a fascinating attraction for tea lovers and history buffs alike – the Kannan Devan Hills Plantation (KDHP) Tea Museum."
      },
      {
        "t": "p",
        "text": "Established in 2005 by the Kanan Devan Hills Plantations Company Private Limited, this museum is the first of its kind in India. It showcases the rich heritage of tea cultivation in Munnar, dating back to 1876, when the first tea saplings were planted in these picturesque hills. A visit here is like stepping back in time to explore how a simple leaf transformed the fortunes of this highland region."
      },
      {
        "t": "p",
        "text": "The KDHP Tea Museum houses an impressive collection of artefacts, photographs, and curios, carefully curated to narrate the story of Munnar’s tea industry. From the moment you arrive, you’re greeted by a granite sundial (1913) crafted by the Art Industrial School at Nazareth, Tamil Nadu – a fitting prelude to the treasures within."
      },
      {
        "t": "ul",
        "items": [
          "An iron-age burial urn (2nd century BC) unearthed in the 1970s.",
          "The original tea roller from 1905, used in the early stages of tea manufacturing.",
          "A rotor vane machine, a vintage CTC (Crush-Tear-Curl) tea processing device.",
          "A Pelton wheel, part of the hydropower generation system that powered tea factories in the 1920s.",
          "A rail engine wheel from the historic Kundaly Valley Light Railway, which once transported tea and supplies between Munnar and Top Station."
        ]
      },
      {
        "t": "h3",
        "text": "Few engaging activities for visitors"
      },
      {
        "t": "ul",
        "items": [
          "Explore the Tea Heritage Walk through the exhibits to understand the journey of Munnar’s tea estates – from the earliest plantations to modern processing techniques. The displays make for an enriching experience, especially for tea enthusiasts keen to learn the story behind their favorite brew.",
          "Tea Tasting Session No visit is complete without indulging in the aromatic world of freshly brewed teas. For a nominal fee (around Rs.100), visitors can savor a variety of flavors and discover the distinct notes that make Munnar tea so special. There’s also a sales outlet where you can purchase premium tea powders and blends to take home as souvenirs.",
          "Location: KDHP Tea Museum, Nallathanni Estate, Munnar, Kerala",
          "Timings: Tuesday to Sunday, 9:00 AM – 5:00 PM (Closed on Mondays)"
        ]
      },
      {
        "t": "h3",
        "text": "Entry Fee"
      },
      {
        "t": "ul",
        "items": [
          "Adults: 150 per person",
          "Children:50 per person",
          "Still Camera: 20"
        ]
      },
      {
        "t": "h2",
        "text": "Why Visit?"
      },
      {
        "t": "p",
        "text": "The Kannan Devan Tea Museum is more than just a tourist attraction – it’s a living chronicle of Munnar’s transformation into one of the world’s premier tea-growing regions. Whether you’re a connoisseur of fine tea, a lover of history, or simply someone looking for a unique cultural experience, this museum offers an insightful journey into a heritage that continues to thrive in Kerala’s misty highlands."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Kannan Devan Tea Museum"
      },
      {
        "t": "ul",
        "items": [
          "September to February (Winter): Cool weather, ideal for combining the museum visit with outdoor sightseeing in Munnar.",
          "March to May (Summer): Pleasant and less crowded, making it a good time to explore."
        ]
      },
      {
        "t": "p",
        "text": "The museum remains closed on Mondays and public holidays – plan accordingly."
      },
      {
        "t": "ul",
        "items": [
          "June to August (Monsoon): The region is misty and green, though heavy rains may affect travel schedules."
        ]
      },
      {
        "t": "h2",
        "text": "How to Reach Kannan Devan Tea Museum"
      },
      {
        "t": "ul",
        "items": [
          "September to February (Winter): The most pleasant season, ideal for exploring forests, heritage sites, and plantations...",
          "March to May (Summer): Slightly warmer, but still suitable for sightseeing. Sugarcane harvest happens around this time.",
          "June to August (Monsoon): The region turns greener and more scenic, though outdoor exploration may be limited by rains.."
        ]
      },
      {
        "t": "p",
        "text": "For the best experience, visit during winter when the weather is cool and comfortable."
      },
      {
        "t": "h2",
        "text": "How to Reach Marayoor"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "The museum is located just 3 km from Munnar town, easily accessible by taxi, auto-rickshaw, or private vehicle.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Aluva (approx. 110 km) and Ernakulam (approx. 125 km). From there, taxis and buses connect to Munnar."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (COK), about 110 km away. Taxis and buses are available to Munnar, followed by a short drive to the museum."
        ]
      },
      {
        "t": "h2",
        "text": "Nearby Attractions Within 10 km of Tea Museum"
      },
      {
        "t": "ul",
        "items": [
          "Eravikulam National Park (Approx. 9 km) – Home to the endangered Nilgiri Tahr and South India’s highest peak, Anamudi.",
          "Pothamedu View Point (Approx. 6 km) – Offers sweeping views of valleys, tea, and coffee plantations.",
          "Blossom Hydel Park (Approx. 3 km) – A landscaped park with gardens, adventure trails, and boating."
        ]
      }
    ],
  },
  "eravikulam-national-park": {
    image: { src: eravikulamNationalPark, alt: "Eravikulam National Park, Munnar" },
    title: "Eravikulam National Park",
    description: "Eravikulam National Park in Munnar is home to the endangered Nilgiri Tahr and stunning hilltop grasslands.",
    blocks: [
      {
        "t": "p",
        "text": "Eravikulam National Park is spread over an extensive area of 97 sq km along the crest of Western Ghats in the high ranges of Idukki district. The park is located 23 km away from Blanket Hotel and Spa. This national park holds the largest viable population of Tahr, several other species of rare animals, birds, and butterflies. The tourism zone will be closed in the calving season during Feb–March every year. The park offers a magnificent view of the tea plantations and also of the rolling hills caressed by the mist. The park becomes a hot destination when the hill slopes get covered in a carpet of blue, resulting from the flowering of Neelakurinji. It is a plant endemic to this part of the Western Ghats which blooms once in twelve years."
      },
      {
        "t": "h2",
        "text": "Eravikulam National Park: A Timeless Saga of Wilderness and Conservation"
      },
      {
        "t": "p",
        "text": "Perched in the misty hills of Idukki, Kerala, Eravikulam National Park is more than a breathtaking destination — it’s a living chronicle of exploration, ambition, and the triumph of conservation. Declared Kerala’s first national park on 19 May 1978, Eravikulam’s story is one of remarkable transformation, from colonial hunting ground to a sanctuary for the endangered Nilgiri Tahr."
      },
      {
        "t": "p",
        "text": "Long before its conservation fame, Eravikulam — also known as Hamilton’s Plateau — captivated early explorers. In 1854, Colonel D. Hamilton described its deeply carved valleys, massive peaks, and towering crags as “surpassingly grand and incomparably beautiful.” By 1877, British officer John Daniel Munro secured a land concession from the Poonjar Raja, opening the high ranges to planters. That same year, Henry Gribble Turner and A.W. Turner, guided by the indigenous Mudhuvan tribe, scaled the mighty Anamudi Peak."
      },
      {
        "t": "p",
        "text": "Despite efforts to cultivate cinchona, coffee, sisal, and tea, the rugged plateau resisted agriculture. By 1879, planters had formed the North Travancore Land Planting and Agricultural Society, but the land’s commercial prospects remained limited. Ironically, this failure preserved Eravikulam’s pristine beauty. The Kanan Devan Hills Produce Company (KDHP) eventually designated it as a private game reserve, ensuring its rugged grasslands and wildlife remained intact."
      },
      {
        "t": "h2",
        "text": "Guardians of the Nilgiri Tahr"
      },
      {
        "t": "p",
        "text": "The Eravikulam plateau turned out to be the perfect refuge for the Nilgiri Tahr, a sure-footed mountain goat endemic to the Western Ghats. By 1936, the Rajamalai region — including Anamudi — had been declared a sanctuary, with hunting strictly regulated. The High Range Game Preservation Association (HRGPA) managed the area, employing Mudhuvan tribespeople as game guards."
      },
      {
        "t": "p",
        "text": "Hunting permits were limited to one or two mature “saddleback” males each year — a controversial policy that, paradoxically, helped maintain a thriving herd of over 600 tahrs. Naturalist J.C. Daniel of the Bombay Natural History Society lauded KDHP’s stewardship in 1970. By the early 1970s, the Eravikulam plateau faced an uncertain future."
      },
      {
        "t": "p",
        "text": "Under the Kannan Devan Hills Act of 1971, unused plantation land was to be redistributed to the landless. Conservationists feared this would fragment the tahr’s habitat. Their efforts gained momentum when Prime Minister Indira Gandhi and Kerala’s Chief Minister intervened. In 1975, the government declared the region the Eravikulam-Rajamala Wildlife Sanctuary. Just three years later, on 19 May 1978, Eravikulam was elevated to the status of a National Park."
      },
      {
        "t": "p",
        "text": "Today, Eravikulam spans 92 sq. km, its rolling plateau rising 2,000 meters above sea level. The park is a mosaic of high-altitude grasslands, shola forests, and shrublands. Dominating the horizon is Anamudi (2,695 m), the highest peak in South India. The park’s streams feed tributaries of the Pambar, Periyar, and Chalakudy rivers. Eravikulam reopens to visitors on 1 April each year after the tahr calving season."
      },
      {
        "t": "h2",
        "text": "Visitor Information"
      },
      {
        "t": "ul",
        "items": [
          "Timings: 7:30 AM – 4:00 PM (Rajamala)",
          "Timings: 8:00 AM – 5:00 PM (Lakkam Waterfalls)",
          "Entry Fee: ₹120 (adults), ₹90 (children), ₹400 (foreigners)",
          "Lakkam Waterfalls: ₹20 per person"
        ]
      },
      {
        "t": "h2",
        "text": "How to Reach Eravikulam National Park"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "The park is about 13 km from Munnar town. Visitors must first reach the park entrance at Rajamalai, where forest department buses take tourists inside. Private vehicles are not allowed beyond the entry point."
        ]
      },
      {
        "t": "h3",
        "text": "By Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Aluva (120 km) and Ernakulam (130 km). Taxis and buses connect these stations to Munnar."
        ]
      },
      {
        "t": "h3",
        "text": "By Air"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (COK), about 120 km away. From there, you can hire a taxi or take a bus to Munnar and then proceed to Rajamalai."
        ]
      },
      {
        "t": "h2",
        "text": "Things to Do at Eravikulam National Park"
      },
      {
        "t": "ul",
        "items": [
          "Wildlife Spotting: Look for Nilgiri Tahr, lion-tailed macaques, gaur, and exotic birds.",
          "Rajamalai Safari: A guided bus ride through scenic grasslands and misty valleys.",
          "Trekking: Explore eco-trails (with permission), including routes towards Anamudi slopes.",
          "Photography: Capture panoramic views, wildlife, and seasonal blooms.",
          "Neelakurinji Bloom (once in 12 years): Witness the hills turning blue."
        ]
      },
      {
        "t": "h2",
        "text": "Nearby Attractions Within 10 km"
      },
      {
        "t": "ul",
        "items": [
          "Lakkam Waterfalls (Approx. 8 km) – A beautiful cascade inside the park area.",
          "Tea Museum, Munnar (Approx. 9 km) – Learn about the history of tea cultivation in the region.",
          "Pothamedu View Point (Approx. 10 km) – Offers sweeping views of tea gardens and valleys.",
          "Nyayamakad Waterfalls (Approx. 9 km) – A popular picnic spot with a tall waterfall."
        ]
      },
      {
        "t": "h2",
        "text": "A Conservation Legacy"
      },
      {
        "t": "p",
        "text": "Eravikulam’s tale is as dramatic as its cliffs and valleys. What began as a colonial outpost for hunting and plantations became a haven for biodiversity through foresight and determined advocacy. Today, standing amidst its windswept grasslands, watching Nilgiri Tahrs navigate sheer rock faces, or waiting for the Neelakurinji to bloom, visitors witness not just a park but the enduring spirit of conservation in Kerala’s high ranges.Eravikulam National Park is more than a destination — it’s a reminder that nature’s most fragile wonders can thrive when vision meets resolve."
      }
    ],
  },
  "echo-point": {
    image: { src: echoPoint, alt: "Echo Point, Munnar, Munnar" },
    title: "Echo Point, Munnar",
    description: "Echo Point in Munnar is a scenic spot where nature echoes your voice, surrounded by misty hills and lake views.",
    blocks: [
      {
        "t": "h2",
        "text": "– Where Nature Speaks"
      },
      {
        "t": "p",
        "text": "Just 15 km from the heart of Munnar, Echo Point is a tranquil retreat nestled amid the misty splendour of Kerala’s Western Ghats. Famous for its natural echo phenomenon, this picturesque spot delights visitors with its blend of serenity, adventure, and breathtaking scenery."
      },
      {
        "t": "p",
        "text": "At Echo Point, the highlight is undoubtedly its fascinating acoustic charm. Stand on the banks, call out, and hear your voice bounce back from the surrounding hills – an experience both playful and magical. For those who love the water, the lake invites you to try paddle boating, rowing, or even speed boating, offering a refreshing view of the verdant hills."
      },
      {
        "t": "p",
        "text": "The area is a photographer’s dream, with mist-draped valleys, emerald tea plantations, and a serene lake creating stunning frames at every turn. Whether you’re looking to capture scenic landscapes or simply soak in the natural beauty, Echo Point delivers."
      },
      {
        "t": "h2",
        "text": "Nearby Attractions"
      },
      {
        "t": "ul",
        "items": [
          "Mattupetty Dam – Just 6 km away, this popular spot is known for boating and its spectacular mountain vistas.",
          "Kundala Lake – About 8 km from Echo Point, this tranquil lake offers peaceful boat rides amid pristine surroundings.",
          "Top Station-(Approx. 9 km)The highest point in Munnar that offers panoramic views of the Western Ghats and the neighboring state of Tamil Nadu. Famous for its misty valleys and the rare Neelakurinji flowers that bloom once every 12 years.",
          "Photo Point (Approx. 7 km)-A picturesque stretch of tea gardens, perfect for clicking postcard-worthy photographs with misty hills in the background.",
          "Tea Plantations & Gardens (Within 5–10 km)-The area around Echo Point is filled with sprawling tea estates. Many plantations allow visitors to walk through the fields and even learn about tea processing."
        ]
      },
      {
        "t": "p",
        "text": "Echo Point isn’t just another stop on your Munnar itinerary – it’s a place where nature speaks back, leaving you refreshed, inspired, and eager to return."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Echo Point"
      },
      {
        "t": "p",
        "text": "The ideal time to visit Echo Point is between September and February, when the weather in Munnar is cool, pleasant, and perfect for outdoor activities. During these months, the skies are clear, the valley views are breathtaking, and the echo phenomenon can be experienced at its best."
      },
      {
        "t": "ul",
        "items": [
          "Winter (September – February): The most recommended season, with temperatures ranging between 5°C and 20°C. The misty hills and fresh mountain air make it a magical time to enjoy trekking, boating, and photography.",
          "Summer (March – May): Days are slightly warmer but still comfortable, making it a good option for travelers who prefer less crowd. The greenery remains lush, and evenings are cool.",
          "Monsoon (June – August): The region receives heavy rainfall, which enhances the beauty of the surrounding landscapes but may restrict activities like trekking and boating. This season is ideal for those who love misty weather and solitude."
        ]
      },
      {
        "t": "h2",
        "text": "How to Reach Echo Point"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Munnar is well-connected by road to nearby cities like Kochi (130 km), Madurai (135 km), and Coimbatore (150 km). From Munnar town, you can hire a taxi, take an auto-rickshaw, or drive yourself to Echo Point. Local buses also operate on this route, making it an accessible option for budget travelers.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Aluva (approx. 110 km), Ernakulam (approx. 130 km), and Madurai (approx. 135 km). From the station, you can hire a cab or board a bus to Munnar and then proceed to Echo Point."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The closest airport is Cochin International Airport (COK), situated around 110 km from Munnar. From the airport, taxis and buses are available to Munnar, followed by a short drive to Echo Point."
        ]
      },
      {
        "t": "h3",
        "text": "Local Travels:"
      },
      {
        "t": "ul",
        "items": [
          "Once in Munnar, taxis and private vehicles are the most convenient way to reach Echo Point. The drive offers panoramic views, so it’s worth stopping at viewpoints along the way"
        ]
      },
      {
        "t": "h2",
        "text": "Attractions Within 10 km of Mattupetty Dam"
      },
      {
        "t": "ul",
        "items": [
          "Echo Point (6 km) – Famous for its natural echo phenomenon and beautiful lake views.",
          "Kundala Lake (9 km) – A scenic spot offering boating amidst misty hills",
          "Top Station (10 km) – A viewpoint with panoramic vistas of the Western Ghats..",
          "Kundala Tea Plantations (within 7 km) – Perfect for a walk through lush greenery.",
          "Photo Point (3 km) – A picturesque spot ideal for photography amidst tea gardens."
        ]
      }
    ],
  },
  "chinnar-wildlife-sanctuary": {
    image: { src: chinnarWildlifeSanctuary, alt: "Chinnar Wildlife Sanctuary – A Biodiversity Hotspot in Munnar, Munnar" },
    title: "Chinnar Wildlife Sanctuary – A Biodiversity Hotspot in Munnar",
    description: "Chinnar Wildlife Sanctuary MunnarChinnar is located in the rainshadow region of Western Ghats and receives very less amount of rainfall every year.",
    blocks: [
      {
        "t": "p",
        "text": "Declared a protected area in August 1984, the Chinnar Wildlife Sanctuary lies in the Idukki district of Kerala, forming an important part of the Western Ghats. Unlike the lush rainforests for which Kerala is famous, Chinnar is unique for its dry, deciduous thorn forests and scrublands, making it one of the most distinctive sanctuaries in southern India.."
      },
      {
        "t": "h2",
        "text": "Chinnar is home to 34 species of mammals, including:"
      },
      {
        "t": "ul",
        "items": [
          "Indian elephant",
          "Bengal tiger",
          "Leopard",
          "Gaur (Indian bison)",
          "Sambar deer",
          "Nilgiri tahr",
          "The rare rusty-spotted cat"
        ]
      },
      {
        "t": "p",
        "text": "It also shelters one of the largest populations of the endangered Grizzled Giant Squirrel, and it is India’s only rehabilitation centre for Indian star tortoises."
      },
      {
        "t": "h3",
        "text": "Birds, Reptiles & Butterflies"
      },
      {
        "t": "p",
        "text": "The sanctuary boasts 225+ species of birds, such as the yellow-throated bulbul, grey heron, crested serpent eagle, and many more. Reptile lovers may spot the Indian star tortoise, mugger crocodile, and several snake species. Chinnar is also a butterfly haven, with 156 recorded species, including rare and endemic varieties."
      },
      {
        "t": "h3",
        "text": "With over 1,000 species of flowering plants, Chinnar’s landscape includes"
      },
      {
        "t": "ul",
        "items": [
          "Dry deciduous forests – Sandalwood, acacia, tamarind",
          "Riparian forests – Terminalia arjuna, mango, and other water-loving trees",
          "Sholas – Small patches of evergreen montane forest in higher altitudes",
          "Grasslands – Rolling meadows in the upper reaches"
        ]
      },
      {
        "t": "h3",
        "text": "Rivers and Waterfalls"
      },
      {
        "t": "p",
        "text": "Two perennial rivers, the Chinnar River and the Pambar River, nourish this otherwise dry ecosystem. The Pambar, rising in the Anamudi Hills, flows through the sanctuary, joining the Chinnar River at Koottar before entering Tamil Nadu’s Amaravati Reservoir. On its way, the river creates the picturesque Thoovanam Waterfalls, one of the top trekking destinations inside the sanctuary."
      },
      {
        "t": "h2",
        "text": "Trekking and Eco-Tourism"
      },
      {
        "t": "p",
        "text": "The Kerala Forest Department, together with local tribal eco-development committees, organizes a range of trekking and wildlife programs, such as:"
      },
      {
        "t": "ul",
        "items": [
          "Guided treks to Thoovanam Waterfalls",
          "Nature walks along riverbanks and to watchtowers",
          "River trekking on the Pambar",
          "Visits to nearby tribal settlements, ancient dolmens, and a medicinal garden in Marayur"
        ]
      },
      {
        "t": "p",
        "text": "These experiences provide not just adventure, but also insight into the delicate balance of this unique ecosystem."
      },
      {
        "t": "h3",
        "text": "Visitor Information"
      },
      {
        "t": "ul",
        "items": [
          "Location: About 42 km from Munnar (60 km by road) and 16 km from Marayur, on State Highway.",
          "Best Time to Visit: October to November, when the weather is pleasant and wildlife sightings are excellent",
          "How to Explore: Hire a licensed guide from the sanctuary office to enjoy trekking routes and eco-stays safely."
        ]
      },
      {
        "t": "p",
        "text": "From its dry thorn forests and shimmering waterfalls to rare wildlife and vibrant birdlife, Chinnar Wildlife Sanctuary stands as a reminder that Kerala’s natural beauty is as diverse as it is enchanting. Whether you seek adventure, photography, or a quiet communion with nature, Chinnar promises an unforgettable experience."
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Chinnar Wildlife Sanctuary"
      },
      {
        "t": "ul",
        "items": [
          "October to March (Winter): The best season with pleasant weather for trekking and wildlife spotting...",
          "April to June (Summer): Hot and dry, but excellent for animal sightings as wildlife gathers near water sources..",
          "July to September (Monsoon): Moderate rainfall, not the ideal time for treks, but the sanctuary turns greener and more scenic."
        ]
      },
      {
        "t": "h3",
        "text": "Visit early morning or late evening for the best chances of spotting wildlife."
      },
      {
        "t": "h2",
        "text": "How to Reach Chinnar Wildlife Sanctuary"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Chinnar is about 60 km from Munnar and well-connected via the Munnar–Udumalpet road. Regular buses, taxis, and private vehicles are available.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway station is Pollachi (60 km) in Tamil Nadu. Aluva (180 km) and Ernakulam (200 km) are other major stations connected to Kerala’s cities."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The nearest airport is Cochin International Airport (COK), around 200 km away. From the airport, hire a cab or take a bus to Munnar and continue towards Chinnar."
        ]
      },
      {
        "t": "h3",
        "text": "Local Access"
      },
      {
        "t": "ul",
        "items": [
          "Entry to the sanctuary is through the Marayoor – Udumalpet road, where tickets can be purchased at the forest check post."
        ]
      },
      {
        "t": "h3",
        "text": "Nearby Attractions Within 10 km of Chinnar Wildlife Sanctuary"
      },
      {
        "t": "ul",
        "items": [
          "Thoovanam Waterfalls (Approx. 8 km) – A breathtaking cascade inside the sanctuary, accessible via a guided trek.",
          "Marayoor Sandalwood Forests (Approx. 9 km) – Known for natural sandalwood trees and ancient dolmens.",
          "Indira Gandhi Wildlife Sanctuary (Approx. 10 km, Tamil Nadu side) – A continuation of the same ecosystem, rich in flora and fauna..",
          "Rajiv Gandhi Children’s Park, Marayoor (Approx. 7 km) – A peaceful picnic spot for families visiting the region."
        ]
      }
    ],
  },
  "marayoor": {
    image: { src: marayoor, alt: "Marayoor Munnar, Munnar" },
    title: "Marayoor Munnar",
    description: "Marayoor near Munnar is known for sandalwood forests, ancient dolmens, sugarcane farms, and natural beauty.",
    blocks: [
      {
        "t": "h2",
        "text": "Kerala’s Hidden Valley of Sandalwood and Prehistoric Marvels"
      },
      {
        "t": "p",
        "text": "Marayoor, located 48 km from Blanket Hotel and Spa, is a rain shadow village lying in the eastern side of the Western Ghats and is bordered by the neighbouring state Tamil Nadu. Marayoor is the only place in Kerala with a natural growth of sandalwood trees.Sandalwood, the famous aromatic wood is yielded by the family of trees belonging to the genus Santalum. This particular wood which is heavy, fine-grained and yellow in color, retains its fragrance for decades. Marayoor Sarkkara( Jaggery) is one of the sweetest jaggeries in the world."
      },
      {
        "t": "p",
        "text": "Sugarcane farms in Marayoor known for a tasty variety of solid molasses Marayoor, can see ancient dolmens(Muniyara) and rock paintings which date back to the Stone Age. These Muniyaras are made with four stones to make a box shape and with one stone to cover it. The place is inhabited by a group of tribals who are primarily engaged in agriculture. The temperature in summer goes up to 30 degree Celsius while the winter temperature can come down to as low as 8 degree Celsius."
      },
      {
        "t": "h2",
        "text": "The name Marayoor carries echoes of mystery, with several interpretations::"
      },
      {
        "t": "ul",
        "items": [
          "Derived from the Tamil/Malayalam words “mara” (hide) and “ooru” (village), it means “the hidden village.",
          "Some historians link it to the Maravar tribe, who once lived in this region, ambushing travellers from the surrounding woods.",
          "Another view connects it to “mala” (mountain) and “oor” (land), suggesting “land hidden by mountains."
        ]
      },
      {
        "t": "p",
        "text": "Whichever legend you choose, the name perfectly reflects Marayoor’s secluded and enchanting setting."
      },
      {
        "t": "h3",
        "text": "Marayoor is a living archive of human civilisation:"
      },
      {
        "t": "ul",
        "items": [
          "Dolmens (Muniyaras): Scattered across hillsides, these stone burial chambers date back to the Iron Age. Some rise over three metres tall, standing firm after thousands of years.",
          "Ezhuthu Guha Rock Paintings: Found in the Koodakavu Sandalwood Reserve, these striking motifs of humans, animals, and abstract shapes date back to the Stone Age, with some believed to be over 10,000 years old.",
          "Historical migrations from Tamil Nadu during the 18th century added cultural layers, giving rise to the five villages known as Anju Nadu: Kanthalloor, Keezhanthur, Karayur, Marayur, and Kottakudi."
        ]
      },
      {
        "t": "h3",
        "text": "Marayoor’s charm lies equally in its landscapes and produce:"
      },
      {
        "t": "ul",
        "items": [
          "Sandalwood Forests: Spanning over 1,400 hectares, this is Kerala’s only naturally grown sandalwood reserve, protected by the Forest Department. Visitors can view the trees from designated areas.",
          "Sugarcane Plantations & Jaggery Making: The region’s vast sugarcane fields produce the famous Marayoor Sharkara, an aromatic jaggery crafted through age-old techniques.",
          "Pambar River: Originating from the Anamudi hills, this river flows through Marayoor, nourishing fields, forests, and villages along its banks.",
          "Waterfalls, bamboo forests, and quaint hamlets complete the valley’s enchanting canvas.",
          "Visits to nearby tribal settlements, ancient dolmens, and a medicinal garden in Marayur"
        ]
      },
      {
        "t": "h3",
        "text": "For explorers and nature lovers, Marayoor is a gateway to exciting trails and cultural encounters:"
      },
      {
        "t": "ul",
        "items": [
          "Trek through sandalwood groves, evergreen shola forests, and grassy meadows..",
          "Spot wildlife like the Nilgiri Langur and the Giant Malabar Squirrel.",
          "Visit nearby sites such as Chinnar Wildlife Sanctuary, Thoovanam Waterfalls, Kovilkadavu dolmens, Ellaipatti View Point, and the majestic Meesapulimala Peak.."
        ]
      },
      {
        "t": "h2",
        "text": "Best Time to Visit Marayoor"
      },
      {
        "t": "ul",
        "items": [
          "September to February (Winter): The most pleasant season, ideal for exploring forests, heritage sites, and plantations...",
          "March to May (Summer): Slightly warmer, but still suitable for sightseeing. Sugarcane harvest happens around this time.",
          "June to August (Monsoon): The region turns greener and more scenic, though outdoor exploration may be limited by rains.."
        ]
      },
      {
        "t": "p",
        "text": "For the best experience, visit during winter when the weather is cool and comfortable."
      },
      {
        "t": "h2",
        "text": "How to Reach Marayoor"
      },
      {
        "t": "h3",
        "text": "By Road"
      },
      {
        "t": "ul",
        "items": [
          "Marayoor is about 40 km from Munnar on the Munnar–Udumalpet road. Taxis, private cars, and KSRTC buses frequently connect Munnar and Marayoor.."
        ]
      },
      {
        "t": "h3",
        "text": "by Train"
      },
      {
        "t": "ul",
        "items": [
          "The nearest railway stations are Pollachi (85 km) in Tamil Nadu, and Aluva (120 km) and Ernakulam (130 km) in Kerala. From there, buses and taxis are available."
        ]
      },
      {
        "t": "h3",
        "text": "By Air:"
      },
      {
        "t": "ul",
        "items": [
          "The nearest airport is Cochin International Airport (COK), about 120 km away. From the airport, taxis and buses can take you to Munnar and onward to Marayoor."
        ]
      },
      {
        "t": "h3",
        "text": "Nearby Attractions Within 10 km of Marayoor"
      },
      {
        "t": "ul",
        "items": [
          "Chinnar Wildlife Sanctuary (Approx. 9 km) – A dry forest habitat known for its grizzled giant squirrels, elephants, and trekking to Thoovanam Waterfalls.",
          "Thoovanam Waterfalls (Approx. 9 km) – A spectacular cascade inside Chinnar Sanctuary, accessible via a guided trek.",
          "Rajiv Gandhi Children’s Park (Approx. 3 km) – A peaceful family-friendly spot with green lawns and play areas.",
          "Sugarcane Plantations (Within 5 km) – Walk through fields where the famous Marayoor jaggery is produced."
        ]
      },
      {
        "t": "p",
        "text": "Marayoor is more than a sightseeing spot; it’s a rare meeting point of history, culture, and nature. From ancient dolmens and mysterious rock art to fragrant sandalwood forests and traditional jaggery-making, every corner tells a story. Whether you seek adventure, heritage, or tranquil beauty, this “hidden village” in Kerala promises an unforgettable journey."
      }
    ],
  },
};

const HOTEL = /Blanket Hotel (?:&|and) Spa/;

/** The page as another resort shows it: lines that talk about Blanket Hotel & Spa are left out, since they would not be true there. */
function localise(page: SightPage, name: string): SightPage {
  const blocks: SightBlock[] = [];
  let skipAnswer = false;
  for (const b of page.blocks) {
    if (b.t === "img") { blocks.push(b); continue; }
    if (b.t === "ul") {
      const items = b.items.filter((x) => !HOTEL.test(x));
      if (items.length) blocks.push({ t: "ul", items });
      continue;
    }
    if (skipAnswer && b.t === "p") { skipAnswer = false; continue; }
    skipAnswer = false;
    if (HOTEL.test(b.text)) { if (b.t === "q") skipAnswer = true; continue; }
    blocks.push(b);
  }
  return { ...page, title: page.title && HOTEL.test(page.title) ? null : page.title, description: page.description.replace(new RegExp(HOTEL.source, "g"), name), blocks };
}

/** A sight's page for a resort. Blanket Hotel & Spa gets the text as written; other resorts pass their own name. */
export const sight = (slug: string, resortName?: string): { slug: string; image: SightPage["image"]; page: SightPage } => ({
  slug,
  image: sights[slug].image,
  page: resortName ? localise(sights[slug], resortName) : sights[slug],
});
