// Starting data for the frontend-only version. Attractions are real places in Tumakuru
// district whose details still await admin verification; food outlets, stays and guides
// are made-up sample listings (sample: true). Replace this file with database reads later.
import aralaguppe from "@/assets/aralaguppe-photo.jpg.asset.json";
import devarayanadurga from "@/assets/devarayanadurga-photo.jpg.asset.json";
import foodAkkiRotti from "@/assets/food-akki-rotti.jpg";
import foodHolige from "@/assets/food-holige.jpg";
import foodRagiMudde from "@/assets/food-ragi-mudde.jpg";
import foodThatteIdli from "@/assets/food-thatte-idli.jpg";
import goravanahalli from "@/assets/goravanahalli.jpg";
import guide1 from "@/assets/guide-1.jpg";
import guide2 from "@/assets/guide-2.jpg";
import guide3 from "@/assets/guide-3.jpg";
import guide4 from "@/assets/guide-4.jpg";
import jayamangali from "@/assets/jayamangali.jpg";
import kaggaladu from "@/assets/kaggaladu-photo.jpg.asset.json";
import kaidala from "@/assets/kaidala-photo.jpg.asset.json";
import madhugiri from "@/assets/madhugiri-photo.jpg.asset.json";
import mandaragiri from "@/assets/mandaragiri-photo.jpg.asset.json";
import markonahalli from "@/assets/markonahalli-photo.jpg.asset.json";
import namadaChilume from "@/assets/namada-chilume.jpg";
import siddaganga from "@/assets/siddaganga-photo.jpg.asset.json";
import siddaraBetta from "@/assets/siddara-betta.jpg";
import stayFarm from "@/assets/stay-farm.jpg";
import stayHeritage from "@/assets/stay-heritage.jpg";
import stayHill from "@/assets/stay-hill.jpg";
import stayRoom from "@/assets/stay-room.jpg";

import type { Enquiry, Listing, ListingKind, Review } from "./types";

export const DEMO_PROVIDER_ID = "demo-provider";

export const DEFAULT_IMAGE: Record<ListingKind, string> = {
  attraction: namadaChilume,
  food: foodRagiMudde,
  stay: stayFarm,
  guide: guide1,
};

type ListingInput = Partial<Listing> & Pick<Listing, "id" | "kind" | "name" | "lat" | "lng">;

export function makeListing(input: ListingInput): Listing {
  return {
    tagline: "",
    description: "",
    image: DEFAULT_IMAGE[input.kind],
    imageCredit: "",
    imageSourceUrl: "",
    taluk: "Tumakuru",
    address: "",
    phone: "",
    email: "",
    moderation: "approved",
    verified: false,
    sample: false,
    ownerId: null,
    tags: [],
    priceNote: "",
    category: null,
    timings: "",
    entryFee: "",
    feeVerified: false,
    featured: false,
    hiddenGem: false,
    languages: [],
    experienceYears: 0,
    ...input,
  };
}

export const ILLUSTRATION = "Illustration — a real photo of this place is still needed";
const UNVERIFIED_TIMINGS = "Not yet verified — please confirm locally before you travel";
const UNVERIFIED_FEE = "Not yet verified";

const attraction = (input: Omit<ListingInput, "kind">) =>
  makeListing({
    kind: "attraction",
    timings: UNVERIFIED_TIMINGS,
    entryFee: UNVERIFIED_FEE,
    ...input,
  });

const sample = (input: ListingInput) => makeListing({ sample: true, ...input });

export const seedListings: Listing[] = [
  attraction({
    id: "devarayanadurga",
    name: "Devarayanadurga",
    category: "Hills",
    tagline: "Forested hill station with twin Narasimha temples",
    description:
      "A cool, wooded hill range a short drive from Tumakuru city. The Bhoga Narasimha temple sits at the foot of the hill and the Yoga Narasimha temple near the top, with wide views over the surrounding state forest. A favourite for sunrise drives, short walks and birdwatching.",
    image: devarayanadurga.url,
    imageCredit: "Psubhashish, CC BY-SA 4.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Devarayanadurga_hills.jpg",
    taluk: "Tumakuru",
    address: "Devarayanadurga, Tumakuru taluk",
    lat: 13.3737,
    lng: 77.2079,
    tags: ["Sunrise views", "Temples", "Forest drive", "Birdwatching"],
    featured: true,
  }),
  attraction({
    id: "namada-chilume",
    name: "Namada Chilume",
    category: "Nature & Wildlife",
    tagline: "A natural spring flowing out of solid rock",
    description:
      "A small perennial spring that emerges from a rock in the Devarayanadurga forest. Local legend says Lord Rama struck the rock with an arrow to find water. The quiet forest setting and the nearby deer park make it an easy family stop.",
    image: namadaChilume,
    imageCredit: ILLUSTRATION,
    taluk: "Tumakuru",
    address: "Devarayanadurga road, Tumakuru taluk",
    lat: 13.365,
    lng: 77.193,
    tags: ["Natural spring", "Deer park", "Picnic spot"],
  }),
  attraction({
    id: "siddaganga-matha",
    name: "Sri Siddaganga Matha",
    category: "Temples",
    tagline: "Historic matha known for education and free meals",
    description:
      "A revered Lingayat matha at Kyathsandra on the edge of Tumakuru city, known across Karnataka for housing, feeding and educating thousands of children. A flight of steps leads to the Siddalingeshwara shrine on the hill behind the campus.",
    image: siddaganga.url,
    imageCredit: "Deepa arul, CC BY-SA 4.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Siddaganga_matha_Nandi.jpg",
    taluk: "Tumakuru",
    address: "Kyathsandra, Tumakuru",
    lat: 13.3225,
    lng: 77.146,
    tags: ["Pilgrimage", "Hill shrine", "Community kitchen"],
    featured: true,
  }),
  attraction({
    id: "madhugiri-fort",
    name: "Madhugiri Fort",
    category: "Forts",
    tagline: "A fort climbing one of Asia's largest single-rock hills",
    description:
      "Madhugiri's enormous granite dome is often described as one of the largest monoliths in Asia. Fort walls, gateways and watchtowers climb its steep slope to a ruined temple at the summit. The trek is exposed and demanding, so start early and carry water.",
    image: madhugiri.url,
    imageCredit: "Saurabh Sharan, CC BY-SA 3.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Madhugiri_1.JPG",
    taluk: "Madhugiri",
    address: "Madhugiri town",
    lat: 13.659,
    lng: 77.208,
    tags: ["Trekking", "Fort walls", "Panoramic views"],
    featured: true,
  }),
  attraction({
    id: "kaidala",
    name: "Kaidala Chennakeshava Temple",
    category: "Heritage",
    tagline: "Village temple tied to the legend of sculptor Jakanachari",
    description:
      "A quiet temple in Kaidala village near Tumakuru. Tradition links it to the legendary sculptor Jakanachari, who is said to have regained his hand here — the village name is often explained as 'restored hand'. Fine stone pillars and a peaceful village setting.",
    image: kaidala.url,
    imageCredit: "Shailesh.patil, CC BY-SA 3.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Entrance_of_ChannaKeshawa_Temple_-_Kaidala.JPG",
    taluk: "Tumakuru",
    address: "Kaidala, near Gulur, Tumakuru taluk",
    lat: 13.29,
    lng: 77.085,
    tags: ["Stone carving", "Legend", "Village walk"],
    hiddenGem: true,
  }),
  attraction({
    id: "goravanahalli",
    name: "Goravanahalli Mahalakshmi Temple",
    category: "Temples",
    tagline: "Popular Mahalakshmi shrine in the Koratagere countryside",
    description:
      "A well-known temple dedicated to Goddess Mahalakshmi, drawing devotees from across the state, especially on Tuesdays and Fridays. It is often combined with a visit to nearby Theetha reservoir and Siddara Betta.",
    image: goravanahalli,
    imageCredit: ILLUSTRATION,
    taluk: "Koratagere",
    address: "Goravanahalli, Koratagere taluk",
    lat: 13.494,
    lng: 77.277,
    tags: ["Pilgrimage", "Countryside"],
  }),
  attraction({
    id: "siddara-betta",
    name: "Siddara Betta",
    category: "Hills",
    tagline: "Boulder hill of caves, hermits and medicinal plants",
    description:
      "The 'hill of saints' is a rocky outcrop with natural caves, a cave shrine and slopes long known for medicinal plants. The climb winds between giant boulders and rewards you with views over the plains of Koratagere.",
    image: siddaraBetta,
    imageCredit: ILLUSTRATION,
    taluk: "Koratagere",
    address: "Near Tovinakere, Koratagere taluk",
    lat: 13.565,
    lng: 77.223,
    tags: ["Caves", "Trekking", "Medicinal plants"],
    hiddenGem: true,
  }),
  attraction({
    id: "mandaragiri",
    name: "Mandaragiri Hill",
    category: "Heritage",
    tagline: "Jain hill shrines beside the highway, with lake views",
    description:
      "Also called Basadi Betta, this low granite hill just off the Bengaluru–Tumakuru highway has a cluster of Jain temples on top, reached by a flight of steps, and a striking peacock-feather-shaped meditation hall at its base.",
    image: mandaragiri.url,
    imageCredit: "Sumanth M S, CC BY-SA 4.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Guru_Mandir_-_Mandargiri_Hill.jpg",
    taluk: "Tumakuru",
    address: "Pandithanahalli, off NH 48, Tumakuru taluk",
    lat: 13.297,
    lng: 77.165,
    tags: ["Jain heritage", "Short climb", "Lake view"],
    hiddenGem: true,
  }),
  attraction({
    id: "markonahalli-dam",
    name: "Markonahalli Dam",
    category: "Lakes & Dams",
    tagline: "A calm reservoir on the Shimsha river",
    description:
      "An early twentieth-century dam across the Shimsha in Kunigal taluk. The broad reservoir, low hills and coconut groves make it a relaxed sunset stop and a good place to watch water birds.",
    image: markonahalli.url,
    imageCredit: "Mike Prince from Bangalore, India, CC BY 2.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Markonahalli_Reservoir_(50935105042).jpg",
    taluk: "Kunigal",
    address: "Markonahalli, Kunigal taluk",
    lat: 12.927,
    lng: 76.93,
    tags: ["Sunset", "Water birds", "Picnic spot"],
  }),
  attraction({
    id: "jayamangali",
    name: "Jayamangali Blackbuck Reserve",
    category: "Nature & Wildlife",
    tagline: "Open grassland home to herds of blackbuck",
    description:
      "A conservation reserve of grassland and scrub near Maidenahalli in Madhugiri taluk, protecting one of Karnataka's notable blackbuck populations along with many grassland birds. Early mornings are best for sightings.",
    image: jayamangali,
    imageCredit: ILLUSTRATION,
    taluk: "Madhugiri",
    address: "Maidenahalli, Madhugiri taluk",
    lat: 13.735,
    lng: 77.325,
    tags: ["Blackbuck", "Grassland birds", "Photography"],
    hiddenGem: true,
  }),
  attraction({
    id: "kaggaladu",
    name: "Kaggaladu Bird Village",
    category: "Nature & Wildlife",
    tagline: "A village that shelters nesting painted storks",
    description:
      "In Kaggaladu village in Sira taluk, painted storks and grey herons nest on the village's tamarind trees, protected by the residents themselves. Nesting is seasonal, so check with locals before you go.",
    image: kaggaladu.url,
    imageCredit: "Vikashegde, CC BY-SA 4.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Kaggaladu03.jpg",
    taluk: "Sira",
    address: "Kaggaladu, Sira taluk",
    lat: 13.8,
    lng: 76.87,
    tags: ["Painted storks", "Community conservation"],
    hiddenGem: true,
  }),
  attraction({
    id: "aralaguppe",
    name: "Aralaguppe Temples",
    category: "Heritage",
    tagline: "Hoysala and Nolamba-era temples in a small village",
    description:
      "Aralaguppe in Tiptur taluk holds a richly carved Hoysala-style Chennakeshava temple and the much older Kalleshvara temple. Both reward slow looking — friezes, ceilings and doorways are full of detail.",
    image: aralaguppe.url,
    imageCredit: "Dineshkannambadi, CC BY-SA 3.0, via Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Chennakeshava_Temple_at_Aralaguppe_(1250_AD),_Tumkur_district.JPG",
    taluk: "Tiptur",
    address: "Aralaguppe, Tiptur taluk",
    lat: 13.306,
    lng: 76.6,
    tags: ["Hoysala architecture", "Stone carving"],
    featured: true,
  }),

  // ---- Sample community listings (made up for demonstration) ----
  sample({
    id: "food-thatte-idli",
    kind: "food",
    name: "Kyathsandra Thatte Idli Mane",
    tagline: "Plate-sized thatte idli with butter and chutney",
    description:
      "A small family eatery serving the soft, flat thatte idli this stretch of highway is famous for, straight from the steamer from early morning.",
    image: foodThatteIdli,
    taluk: "Tumakuru",
    address: "Kyathsandra, Tumakuru",
    lat: 13.318,
    lng: 77.14,
    phone: "+91 90000 00101",
    tags: ["Thatte idli", "Benne dose", "Filter coffee"],
    priceNote: "About ₹60–150 per person",
  }),
  sample({
    id: "food-ragi-mudde",
    kind: "food",
    name: "Halli Oota Mudde Mess",
    tagline: "Home-style ragi mudde meals near the fort",
    description:
      "A lunch mess run by a local family: ragi mudde, bassaru, soppu saaru and seasonal vegetable palya served on steel plates.",
    image: foodRagiMudde,
    taluk: "Madhugiri",
    address: "Fort road, Madhugiri",
    lat: 13.662,
    lng: 77.212,
    phone: "+91 90000 00102",
    tags: ["Ragi mudde", "Bassaru", "Village meals"],
    priceNote: "About ₹90–180 per person",
  }),
  sample({
    id: "food-holige",
    kind: "food",
    name: "Sihi Holige Angadi",
    tagline: "Fresh holige and traditional snacks",
    description:
      "A women's self-help group shop making bele and kayi holige to order, along with chakli, kodubale and nippattu to take home.",
    image: foodHolige,
    taluk: "Tumakuru",
    address: "M.G. Road area, Tumakuru",
    lat: 13.34,
    lng: 77.101,
    phone: "+91 90000 00103",
    tags: ["Holige", "Chakli", "Kodubale"],
    priceNote: "Holige from about ₹25 each",
  }),
  sample({
    id: "food-akki-rotti",
    kind: "food",
    name: "Thotada Rotti Mane",
    tagline: "Akki rotti cooked on a farm kitchen griddle",
    description:
      "Breakfast and evening tiffin on a coconut farm: akki rotti with ennegayi, ragi rotti and tender coconut from the trees outside.",
    image: foodAkkiRotti,
    taluk: "Kunigal",
    address: "Kunigal–Tumakuru road, Kunigal taluk",
    lat: 13.05,
    lng: 77.03,
    phone: "+91 90000 00104",
    tags: ["Akki rotti", "Ennegayi", "Tender coconut"],
    priceNote: "About ₹80–160 per person",
  }),
  sample({
    id: "stay-farm",
    kind: "stay",
    name: "Durga Thota Farm Stay",
    tagline: "Family farm stay below the Devarayanadurga hills",
    description:
      "Three simple rooms on a working areca and coconut farm. Hosts cook home meals and can arrange a sunrise drive up the hill.",
    image: stayFarm,
    taluk: "Tumakuru",
    address: "Near Devarayanadurga, Tumakuru taluk",
    lat: 13.36,
    lng: 77.2,
    phone: "+91 90000 00201",
    email: "durgathota@example.com",
    tags: ["Home-cooked meals", "Farm walk", "Parking", "Hot water"],
    priceNote: "From about ₹1,800 per night",
  }),
  sample({
    id: "stay-heritage",
    kind: "stay",
    name: "Totti Mane Heritage Home",
    tagline: "A courtyard house in coconut country",
    description:
      "A restored courtyard home with carved wooden pillars. Two guest rooms open onto the central courtyard; breakfast is included.",
    image: stayHeritage,
    taluk: "Tiptur",
    address: "Old town, Tiptur",
    lat: 13.26,
    lng: 76.48,
    phone: "+91 90000 00202",
    email: "tottimane@example.com",
    tags: ["Breakfast", "Heritage house", "Guided temple visit"],
    priceNote: "From about ₹2,400 per night",
  }),
  sample({
    id: "stay-hill",
    kind: "stay",
    name: "Betta View Cottage",
    tagline: "Hillside cottage near Siddara Betta",
    description:
      "A single stone cottage for up to four guests with a sit-out facing the hills. The host family lives next door and serves dinner on request.",
    image: stayHill,
    taluk: "Koratagere",
    address: "Near Tovinakere, Koratagere taluk",
    lat: 13.552,
    lng: 77.228,
    phone: "+91 90000 00203",
    tags: ["Hill view", "Dinner on request", "Trek guidance"],
    priceNote: "From about ₹2,000 per night",
  }),
  sample({
    id: "stay-rooms",
    kind: "stay",
    name: "Kote Residency Rooms",
    tagline: "Clean family-run rooms with a view of the fort",
    description:
      "Six neat rooms a short walk from the Madhugiri fort entrance — handy for an early start on the trek.",
    image: stayRoom,
    taluk: "Madhugiri",
    address: "Near fort entrance, Madhugiri",
    lat: 13.657,
    lng: 77.206,
    phone: "+91 90000 00204",
    email: "koteresidency@example.com",
    ownerId: DEMO_PROVIDER_ID,
    tags: ["Fort view", "Hot water", "Early breakfast"],
    priceNote: "From about ₹1,200 per night",
  }),
  sample({
    id: "guide-ramesh",
    kind: "guide",
    name: "Ramesh Gowda",
    tagline: "Fort treks and local history in Madhugiri",
    description:
      "Born in Madhugiri, Ramesh has led visitors up the fort for years and knows every gateway story along the route.",
    image: guide1,
    taluk: "Madhugiri",
    address: "Madhugiri town",
    lat: 13.661,
    lng: 77.21,
    phone: "+91 90000 00301",
    tags: ["Madhugiri fort trek", "Heritage walks", "Group tours"],
    languages: ["Kannada", "English", "Telugu"],
    experienceYears: 18,
    priceNote: "About ₹800 per group for the fort trek",
  }),
  sample({
    id: "guide-lakshmi",
    kind: "guide",
    name: "Lakshmi Naik",
    tagline: "Nature and birding walks around Devarayanadurga",
    description:
      "A trained naturalist who runs early-morning forest walks and family-friendly nature trails.",
    image: guide2,
    taluk: "Tumakuru",
    address: "Devarayanadurga, Tumakuru taluk",
    lat: 13.37,
    lng: 77.2,
    phone: "+91 90000 00302",
    email: "lakshmi.walks@example.com",
    tags: ["Birdwatching", "Forest walks", "School groups"],
    languages: ["Kannada", "English", "Hindi"],
    experienceYears: 7,
    priceNote: "About ₹500 per person",
  }),
  sample({
    id: "guide-manju",
    kind: "guide",
    name: "Manjunath K.",
    tagline: "Blackbuck and grassland photography trips",
    description:
      "A young wildlife enthusiast from a village beside the reserve who helps visitors spot blackbuck responsibly.",
    image: guide3,
    taluk: "Madhugiri",
    address: "Maidenahalli, Madhugiri taluk",
    lat: 13.73,
    lng: 77.32,
    phone: "+91 90000 00303",
    tags: ["Wildlife spotting", "Photography", "Village visit"],
    languages: ["Kannada", "English"],
    experienceYears: 4,
    priceNote: "About ₹1,000 per morning",
  }),
  sample({
    id: "guide-saraswathamma",
    kind: "guide",
    name: "Saraswathamma",
    tagline: "Temple stories from the Hoysala villages",
    description:
      "A retired teacher who shares the stories carved into the temples of Aralaguppe and nearby villages.",
    image: guide4,
    taluk: "Tiptur",
    address: "Aralaguppe, Tiptur taluk",
    lat: 13.304,
    lng: 76.602,
    phone: "+91 90000 00304",
    tags: ["Temple architecture", "Storytelling", "Half-day tours"],
    languages: ["Kannada", "Hindi"],
    experienceYears: 30,
    priceNote: "About ₹600 per group",
  }),
  sample({
    id: "food-pending",
    kind: "food",
    name: "Namma Kai Ruchi Canteen",
    tagline: "Rice bath and chitranna breakfast counter",
    description: "A new breakfast counter near the Sira bus stand run by two sisters.",
    taluk: "Sira",
    address: "Near bus stand, Sira",
    lat: 13.741,
    lng: 76.905,
    phone: "+91 90000 00105",
    ownerId: "other-provider",
    moderation: "pending",
    tags: ["Rice bath", "Chitranna", "Vade"],
    priceNote: "About ₹40–90 per person",
  }),
];

const review = (r: Omit<Review, "photo" | "sample" | "title"> & { title?: string }): Review => ({
  title: "",
  photo: null,
  sample: true,
  ...r,
});

export const seedReviews: Review[] = [
  review({
    id: "r1",
    listingId: "madhugiri-fort",
    author: "Anitha R.",
    rating: 5,
    text: "Tough climb but the view from the top is unforgettable. Start before 7 am and wear shoes with good grip.",
    status: "approved",
    date: "2026-11-14",
  }),
  review({
    id: "r2",
    listingId: "devarayanadurga",
    author: "Kiran S.",
    rating: 4,
    text: "Lovely misty morning drive. The forest road is beautiful and the temple at the top is very peaceful.",
    status: "approved",
    date: "2026-12-02",
  }),
  review({
    id: "r3",
    listingId: "food-thatte-idli",
    author: "Deepa M.",
    rating: 5,
    text: "Soft idlis, generous butter, and coffee that makes the highway stop worth it.",
    status: "approved",
    date: "2026-12-10",
  }),
  review({
    id: "r4",
    listingId: "guide-ramesh",
    author: "Joseph P.",
    rating: 5,
    text: "Ramesh kept our group safe on the steep sections and told stories at every gateway.",
    status: "approved",
    date: "2026-11-28",
  }),
  review({
    id: "r5",
    listingId: null,
    author: "Meghana & family",
    title: "A weekend of temples, hills and holige",
    rating: 5,
    text: "We spent two days between Aralaguppe, Siddara Betta and Devarayanadurga, staying with a local family. The kids still talk about feeding the calves at the farm.",
    status: "approved",
    date: "2026-12-18",
  }),
  review({
    id: "r6",
    listingId: "stay-farm",
    author: "Praveen",
    rating: 4,
    text: "Simple rooms, wonderful food. Would stay again.",
    status: "pending",
    date: "2026-12-27",
  }),
  review({
    id: "r7",
    listingId: "kaggaladu",
    author: "Birder_BLR",
    rating: 3,
    text: "Came in the wrong month and saw few birds. Check the season first!",
    status: "pending",
    date: "2026-12-29",
  }),
];

export const seedEnquiries: Enquiry[] = [
  {
    id: "e1",
    listingId: "stay-rooms",
    name: "Sunil (sample enquiry)",
    contact: "+91 90000 00999",
    message: "Do you have two rooms for the second Saturday of January? We are four adults.",
    date: "2026-12-28",
  },
];
