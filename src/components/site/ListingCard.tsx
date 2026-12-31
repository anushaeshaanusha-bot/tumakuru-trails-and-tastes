import { Link } from "@tanstack/react-router";
import { Clock, Languages, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { averageRating, publicReviews } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";
import type { Listing } from "@/lib/tourism/types";

import { EnquiryDialog } from "./EnquiryDialog";
import { Stars } from "./Stars";
import { StatusBadge } from "./StatusBadge";

export function ListingCard({ listing, distanceKm }: { listing: Listing; distanceKm?: number }) {
  const { reviews } = useTourism();
  const own = publicReviews(reviews, listing.id);
  const rating = averageRating(own);
  const isAttraction = listing.kind === "attraction";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={listing.image}
          alt={listing.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <StatusBadge listing={listing} className="absolute left-3 top-3" />
        {listing.imageCredit && (
          <span className="absolute bottom-0 right-0 max-w-[70%] truncate rounded-tl-md bg-forest-deep/70 px-1.5 py-0.5 text-[10px] text-primary-foreground">
            {listing.imageSourceUrl ? `Photo: ${listing.imageCredit}` : "Illustration"}
          </span>
        )}
        {listing.category && (
          <span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/85 px-2.5 py-1 text-xs font-medium text-primary-foreground">
            {listing.category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-xl font-semibold leading-snug">
            {isAttraction ? (
              <Link to="/attractions/$id" params={{ id: listing.id }} className="hover:text-primary">
                {listing.name}
              </Link>
            ) : (
              listing.name
            )}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{listing.tagline}</p>
        </div>
        <ul className="grid gap-1.5 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>
              {listing.address || listing.taluk}
              {distanceKm !== undefined && ` · ${distanceKm.toFixed(1)} km away`}
            </span>
          </li>
          {isAttraction && listing.timings && (
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{listing.timings}</span>
            </li>
          )}
          {listing.kind === "guide" && (
            <li className="flex items-start gap-2">
              <Languages className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>
                {listing.languages.join(", ")} · {listing.experienceYears} years guiding
              </span>
            </li>
          )}
          {!isAttraction && listing.phone && (
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{listing.phone}</span>
            </li>
          )}
        </ul>
        {listing.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {listing.tags.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
                {t}
              </li>
            ))}
          </ul>
        )}
        {listing.priceNote && <p className="text-sm font-medium text-earth">{listing.priceNote}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          {rating !== null ? (
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Stars value={rating} /> {rating.toFixed(1)} ({own.length})
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">No reviews yet</span>
          )}
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/map" search={{ focus: listing.id }}>
                Map
              </Link>
            </Button>
            {isAttraction ? (
              <Button asChild size="sm">
                <Link to="/attractions/$id" params={{ id: listing.id }}>
                  Details
                </Link>
              </Button>
            ) : (
              <EnquiryDialog listing={listing}>
                <Button size="sm">{listing.kind === "stay" ? "Booking enquiry" : "Enquire"}</Button>
              </EnquiryDialog>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
