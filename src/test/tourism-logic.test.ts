import { describe, expect, it } from "vitest";

import { listingStatus, nearby, publicListings, publicReviews } from "@/lib/tourism/logic";
import { makeListing } from "@/lib/tourism/seed";
import type { Review } from "@/lib/tourism/types";

const base = { name: "x", kind: "food" as const, lat: 13.34, lng: 77.1 };

describe("tourism rules", () => {
  it("shows visitors only listings an admin approved", () => {
    const listings = [
      makeListing({ ...base, id: "a", moderation: "approved" }),
      makeListing({ ...base, id: "b", moderation: "pending" }),
      makeListing({ ...base, id: "c", moderation: "rejected" }),
    ];
    expect(publicListings(listings).map((l) => l.id)).toEqual(["a"]);
  });

  it("labels sample listings as sample until verified", () => {
    expect(listingStatus(makeListing({ ...base, id: "a", sample: true }))).toBe("sample");
    expect(listingStatus(makeListing({ ...base, id: "a", sample: false }))).toBe("unverified");
    expect(listingStatus(makeListing({ ...base, id: "a", sample: true, verified: true }))).toBe(
      "verified",
    );
  });

  it("shows visitors only reviews an admin approved", () => {
    const r = (id: string, status: Review["status"]): Review => ({
      id,
      listingId: "a",
      author: "n",
      title: "",
      text: "t",
      rating: 4,
      photo: null,
      status,
      sample: false,
      date: "2026-01-01",
    });
    const shown = publicReviews([r("1", "approved"), r("2", "pending"), r("3", "rejected")], "a");
    expect(shown.map((x) => x.id)).toEqual(["1"]);
  });

  it("finds nearby public listings, nearest first, within the radius", () => {
    const listings = [
      makeListing({ ...base, id: "far", lat: 14.1, lng: 77.28 }),
      makeListing({ ...base, id: "near", lat: 13.36, lng: 77.12 }),
      makeListing({ ...base, id: "nearest", lat: 13.341, lng: 77.101 }),
      makeListing({ ...base, id: "hidden", lat: 13.341, lng: 77.101, moderation: "pending" }),
    ];
    const found = nearby({ lat: 13.34, lng: 77.1 }, listings, 15);
    expect(found.map((n) => n.listing.id)).toEqual(["nearest", "near"]);
  });
});
