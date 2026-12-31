// The single place pages read and change tourism data. Today it is in-memory;
// swap the bodies of these actions for backend calls when a database is added.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { DEMO_PROVIDER_ID, seedEnquiries, seedListings, seedReviews } from "./seed";
import type { Enquiry, Listing, Moderation, Review } from "./types";

interface TourismStore {
  listings: Listing[];
  reviews: Review[];
  enquiries: Enquiry[];
  currentProviderId: string;
  addListing: (listing: Omit<Listing, "id">) => Listing;
  updateListing: (id: string, patch: Partial<Listing>) => void;
  removeListing: (id: string) => void;
  setModeration: (id: string, moderation: Moderation) => void;
  setVerified: (id: string, verified: boolean) => void;
  addReview: (review: Omit<Review, "id" | "status" | "date" | "sample">) => void;
  setReviewStatus: (id: string, status: Moderation) => void;
  removeReview: (id: string) => void;
  addEnquiry: (enquiry: Omit<Enquiry, "id" | "date">) => void;
}

const Ctx = createContext<TourismStore | null>(null);

let counter = 0;
const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${++counter}`;
const today = () => new Date().toISOString().slice(0, 10);

export function TourismProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(seedListings);
  const [reviews, setReviews] = useState<Review[]>(seedReviews);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(seedEnquiries);

  const patch = useCallback((id: string, p: Partial<Listing>) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, ...p } : l)));
  }, []);

  const value = useMemo<TourismStore>(
    () => ({
      listings,
      reviews,
      enquiries,
      currentProviderId: DEMO_PROVIDER_ID,
      addListing: (listing) => {
        const created = { ...listing, id: newId(listing.kind) };
        setListings((prev) => [created, ...prev]);
        return created;
      },
      updateListing: patch,
      removeListing: (id) => setListings((prev) => prev.filter((l) => l.id !== id)),
      setModeration: (id, moderation) => patch(id, { moderation }),
      setVerified: (id, verified) => patch(id, { verified }),
      addReview: (review) =>
        setReviews((prev) => [
          { ...review, id: newId("review"), status: "pending", sample: false, date: today() },
          ...prev,
        ]),
      setReviewStatus: (id, status) =>
        setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r))),
      removeReview: (id) => setReviews((prev) => prev.filter((r) => r.id !== id)),
      addEnquiry: (enquiry) =>
        setEnquiries((prev) => [{ ...enquiry, id: newId("enquiry"), date: today() }, ...prev]),
    }),
    [listings, reviews, enquiries, patch],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTourism(): TourismStore {
  const store = useContext(Ctx);
  if (!store) throw new Error("useTourism must be used inside TourismProvider");
  return store;
}
