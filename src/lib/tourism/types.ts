// Shared data shapes for Explore Tumakuru. A future database can mirror these one-to-one.

export type ListingKind = "attraction" | "food" | "stay" | "guide";
export type Moderation = "pending" | "approved" | "rejected";
export type ListingStatus = "verified" | "sample" | "unverified";

export const ATTRACTION_CATEGORIES = [
  "Heritage",
  "Temples",
  "Forts",
  "Hills",
  "Nature & Wildlife",
  "Lakes & Dams",
] as const;
export type AttractionCategory = (typeof ATTRACTION_CATEGORIES)[number];

export interface Listing {
  id: string;
  kind: ListingKind;
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** photographer and licence when the photo is a real one; empty for illustrations */
  imageCredit: string;
  /** page the photo came from, for attribution; empty when there is none */
  imageSourceUrl: string;
  taluk: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  /** pending = waiting for admin, approved = shown publicly, rejected = hidden */
  moderation: Moderation;
  /** true once an admin has checked the details with the owner or on site */
  verified: boolean;
  /** true for made-up demonstration data */
  sample: boolean;
  ownerId: string | null;
  /** food: specialties, stay: amenities, guide: services, attraction: highlights */
  tags: string[];
  priceNote: string;
  // attractions
  category: AttractionCategory | null;
  timings: string;
  entryFee: string;
  feeVerified: boolean;
  featured: boolean;
  hiddenGem: boolean;
  // guides
  languages: string[];
  experienceYears: number;
}

export interface Review {
  id: string;
  /** null = a general travel story not tied to one listing */
  listingId: string | null;
  author: string;
  title: string;
  text: string;
  rating: number;
  photo: string | null;
  status: Moderation;
  sample: boolean;
  date: string;
}

export interface Enquiry {
  id: string;
  listingId: string;
  name: string;
  contact: string;
  message: string;
  date: string;
}

export const KIND_LABEL: Record<ListingKind, string> = {
  attraction: "Attraction",
  food: "Local food",
  stay: "Homestay",
  guide: "Tour guide",
};

export const TALUKS: { name: string; lat: number; lng: number }[] = [
  { name: "Tumakuru", lat: 13.3409, lng: 77.101 },
  { name: "Gubbi", lat: 13.3125, lng: 76.9412 },
  { name: "Kunigal", lat: 13.0232, lng: 77.0252 },
  { name: "Tiptur", lat: 13.2586, lng: 76.4777 },
  { name: "Turuvekere", lat: 13.163, lng: 76.666 },
  { name: "Chikkanayakanahalli", lat: 13.416, lng: 76.62 },
  { name: "Sira", lat: 13.7411, lng: 76.9042 },
  { name: "Madhugiri", lat: 13.66, lng: 77.21 },
  { name: "Koratagere", lat: 13.523, lng: 77.237 },
  { name: "Pavagada", lat: 14.1, lng: 77.28 },
];
