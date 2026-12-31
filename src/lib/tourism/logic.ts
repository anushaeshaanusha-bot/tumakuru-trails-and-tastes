import type { Listing, ListingStatus, Review } from "./types";

interface Point {
  lat: number;
  lng: number;
}

/** Straight-line distance in kilometres. */
export function distanceKm(a: Point, b: Point): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** Only approved listings are shown to visitors. */
export function isPublic(listing: Listing): boolean {
  return listing.moderation === "approved";
}

export function publicListings(listings: Listing[]): Listing[] {
  return listings.filter(isPublic);
}

/** Verified wins; otherwise sample data is always labelled as sample. */
export function listingStatus(listing: Listing): ListingStatus {
  if (listing.verified) return "verified";
  return listing.sample ? "sample" : "unverified";
}

export interface Nearby {
  listing: Listing;
  km: number;
}

/** Public listings within radiusKm of origin, nearest first. */
export function nearby(
  origin: Point,
  listings: Listing[],
  radiusKm: number,
  excludeId?: string,
): Nearby[] {
  return publicListings(listings)
    .filter((l) => l.id !== excludeId)
    .map((listing) => ({ listing, km: distanceKm(origin, listing) }))
    .filter((n) => n.km <= radiusKm)
    .sort((a, b) => a.km - b.km);
}

/** Only reviews an admin has approved are shown to visitors. */
export function publicReviews(reviews: Review[], listingId?: string): Review[] {
  return reviews.filter(
    (r) => r.status === "approved" && (listingId === undefined || r.listingId === listingId),
  );
}

export function averageRating(reviews: Review[]): number | null {
  if (reviews.length === 0) return null;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

export function searchListings(listings: Listing[], query: string): Listing[] {
  const q = query.trim().toLowerCase();
  if (!q) return listings;
  return listings.filter((l) =>
    [l.name, l.tagline, l.taluk, l.address, l.category ?? "", ...l.tags, ...l.languages]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}
