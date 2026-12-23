import type { StaticImageData } from "next/image";
import { img } from "./images";

// Photo registry: every photo used on the experience pages, with the property it was taken at.
// The raw library (./Images, gitignored) is organised by property; file names here start with the same
// prefix (days-, riverside-, munnar-), so you can always tell which resort a picture belongs to.
export const properties = {
  days: { name: "Blanket Days Resort & Spa", place: "Thekkady" },
  riverside: { name: "Blanket Riverside Resort & Spa", place: "Munnar" },
  munnar: { name: "Blanket Hotel & Spa", place: "Munnar" },
} as const;

export type PropertyKey = keyof typeof properties;
export type Photo = { image: StaticImageData; alt: string; property: PropertyKey; focus?: string };

export function propertyLabel(key: PropertyKey) {
  const p = properties[key];
  return `${p.name}, ${p.place}`;
}

const defs = {
  // Nature & wildlife
  daysNatureTreeFrog: { image: img.daysNatureTreeFrog, alt: "A tree frog clinging to moss at night in the Thekkady forest", property: "days", focus: "50% 40%" },
  daysNatureSpider: { image: img.daysNatureSpider, alt: "A spiny spider on its web in the forest", property: "days" },
  daysNatureMinivet: { image: img.daysNatureMinivet, alt: "A bright orange minivet bird perched in a tree", property: "days" },
  daysNatureWalkAerial: { image: img.daysNatureWalkAerial, alt: "Two walkers on a trail through dense plantation forest, seen from above", property: "days" },
  riversideWatchTower: { image: img.riversideWatchTower, alt: "Guests on the watch tower rising above the forest canopy", property: "riverside" },
  riversideWatchTowerAerial: { image: img.riversideWatchTowerAerial, alt: "The watch tower above misty hills and forest", property: "riverside" },
  daysHerpingFrog: { image: img.expNatureFrog, alt: "A small frog on a green leaf at night", property: "days" },
  daysForestBird: { image: img.journalForestBird, alt: "A bird perched on a branch in the Thekkady forest", property: "days", focus: "50% 35%" },

  // Local culture & craft
  riversideAttire: { image: img.expCultureAttire, alt: "A host helping a guest drape a kasavu saree", property: "riverside" },
  riversideKolam: { image: img.riversideKolam, alt: "Guests drawing a colourful kolam on the floor with a local host", property: "riverside" },
  riversideMehendi: { image: img.mMehendi, alt: "Mehendi being applied by hand", property: "riverside" },

  // Plantation & food
  daysSpiceGarden: { image: img.expFoodSpiceGarden, alt: "A chef reaching up to pepper vines in the spice garden", property: "days" },
  daysSpiceChefPepper: { image: img.daysSpiceChefPepper, alt: "A chef reaching for pepper vines in the spice garden", property: "days" },
  daysPepperPicking: { image: img.daysPepperPicking, alt: "Fresh green peppercorns being picked from the vine", property: "days" },
  daysSpiceWalkGuide: { image: img.daysSpiceWalkGuide, alt: "A guide pointing out birds to a guest on the spice plantation walk", property: "days" },
  daysSpiceWalkGuest: { image: img.daysSpiceWalkGuest, alt: "A guest smelling spices among cardamom plants", property: "days" },
  riversideSpiceWalk: { image: img.riversideSpiceWalk, alt: "Guests walking through tall spice plants with a local guide", property: "riverside" },
  riversideCookingDemo: { image: img.riversideCookingDemo, alt: "Chefs and guests at a cooking demonstration on the deck above the valley", property: "riverside" },
  riversideTeaTasting: { image: img.mTeaTasting, alt: "A host guiding two guests through a tea tasting", property: "riverside" },
  daysKeralaCurry: { image: img.mKeralaCurry, alt: "A Kerala curry freshly prepared", property: "days" },

  // Wellness & slow living
  daysAyurvedaTherapy: { image: img.expWellnessAyurveda, alt: "An Ayurveda therapist treating a guest with the hills behind", property: "days" },
  daysAyurvedaRoom: { image: img.daysAyurvedaRoom, alt: "A calm Ayurveda treatment room with a window onto the garden", property: "days" },
  daysAyurvedaBolus: { image: img.daysAyurvedaHerbalBolus, alt: "A herbal poultice and warm oil on a copper tray", property: "days" },
  munnarAyurvedaRoom: { image: img.munnarAyurvedaRoom, alt: "A traditional Ayurveda treatment room", property: "munnar" },
  daysYoga: { image: img.mYoga, alt: "Guests practising yoga on a hill-facing deck", property: "days" },
  daysYogaPranayama: { image: img.daysYogaPranayama, alt: "A guest practising pranayama on the yoga deck above the hills", property: "days" },
  daysYogaTriangle: { image: img.daysYogaTrianglePose, alt: "Two guests in triangle pose on a deck overlooking the valley", property: "days" },
  daysPicnicMist: { image: img.mPicnicMist, alt: "A family picnic on a misty hillside", property: "days" },
  daysPicnicFamily: { image: img.daysPicnicFamily, alt: "A family enjoying a picnic on a green hillside", property: "days" },
  riversidePicnicWaterfall: { image: img.riversidePicnicWaterfall, alt: "A couple picnicking on the lawn beside the river weir", property: "riverside" },

  // Adventure & play
  daysRopeBridge: { image: img.daysRopeBridge, alt: "Guests crossing a rope bridge in the forest", property: "days" },
  daysRopeCanopyWalk: { image: img.daysRopeCanopyWalk, alt: "Guests on a rope walkway among the trees", property: "days" },
  daysZipline: { image: img.daysZipline, alt: "A guest with arms raised on the zipline", property: "days", focus: "50% 40%" },
  riversideBurmaBridge: { image: img.riversideBurmaBridge, alt: "Guests crossing the Burma bridge rope course", property: "riverside" },
  daysArchery: { image: img.daysArchery, alt: "A guest drawing a bow at the archery range", property: "days", focus: "50% 30%" },
  riversideArchery: { image: img.riversideArchery, alt: "A guest at the archery range with a target behind", property: "riverside" },
  riversideBambooRafting: { image: img.riversideBambooRafting, alt: "Guests drifting on a bamboo raft across the lake", property: "riverside" },
  riversideHorseRidePath: { image: img.riversideHorseRidePath, alt: "A guest riding a horse along a stone path beside the river", property: "riverside" },
  riversideHorseRideRiver: { image: img.riversideHorseRideRiver, alt: "A horse ride above rapids on the river", property: "riverside" },
  riversideAirgun: { image: img.riversideAirgunShooting, alt: "A guest taking aim at the airgun shooting range", property: "riverside" },
  riversideFishing: { image: img.riversideFishing, alt: "A guest fishing at the pond beside the bamboo watch tower", property: "riverside" },
  riversideFishFeeding: { image: img.riversideFishFeeding, alt: "A guest feeding the fish at the garden pond", property: "riverside" },
  riversideBoardGames: { image: img.riversideBoardGames, alt: "Two guests playing chess in the lounge", property: "riverside" },
  riversideOutdoorGames: { image: img.mOutdoorGames, alt: "Guests playing outdoor games on the lawn", property: "riverside" },
  riversideBambooWalk: { image: img.responsibleBamboo, alt: "Guests walking along a path through a bamboo forest", property: "riverside" },
  riversideCandlelightDinner: { image: img.riversideCandlelightDinner, alt: "A candlelit dinner for two on the river-view deck", property: "riverside" },
  daysCandleDinnerPoolDeck: { image: img.daysCandleDinnerPoolDeck, alt: "A candlelit dinner for two beside the pool deck at sunset", property: "days" },
  daysOvenPizza: { image: img.mOvenPizza, alt: "A chef at The Oven pizza counter with a guest", property: "days" },
  daysAirgun: { image: img.daysAirgunShooting, alt: "Two guests at the airgun shooting range", property: "days" },
  riversideMultiGym: { image: img.riversideMultiGym, alt: "The gym with treadmills and weights and windows onto the forest", property: "riverside" },
  riversideSwingWalk: { image: img.expAdventureRope, alt: "A guest on the swing walk of the rope adventure course", property: "riverside" },
  riversideCycling: { image: img.riversideCycling, alt: "Two guests cycling along a garden path", property: "riverside" },
  daysCycling: { image: img.daysCycling, alt: "Two guests with bicycles stopping on a forest trail", property: "days" },
  daysKidsSlide: { image: img.daysKidsSlide, alt: "A child on a red slide in the play area", property: "days" },
  daysOutdoorGym: { image: img.daysOutdoorGym, alt: "Guests using the outdoor gym among the trees", property: "days" },
  daysHilltopDeck: { image: img.daysHilltopDeck, alt: "Two guests having tea at a table on the hilltop deck, with mist over the valley", property: "days" },
  daysInfinityPool: { image: img.daysInfinityPool, alt: "A guest at the edge of the infinity pool looking over the hills", property: "days" },
  munnarInfinityPool: { image: img.munnarInfinityPool, alt: "A guest at the edge of the glass-fronted infinity pool", property: "munnar" },
  daysParradice: { image: img.daysParradice, alt: "Guests at the thatched Parradice counter among the trees", property: "days" },
  daysTableTennis: { image: img.daysTableTennis, alt: "A guest playing table tennis in the indoor games room", property: "days" },
  daysSnooker: { image: img.daysIndoorGames, alt: "Guests playing snooker in the indoor games room", property: "days" },
  daysDrawing: { image: img.daysArtCorner, alt: "A guest painting at an easel in the art corner", property: "days" },
  riversideCampfire: { image: img.riversideCampfire, alt: "A campfire lit on the lawn at dusk", property: "riverside" },
  daysCampfireNight: { image: img.daysCampfireNight, alt: "A campfire in front of a lit cottage at night", property: "days" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof defs;
export const photos: Record<PhotoKey, Photo> = defs;
