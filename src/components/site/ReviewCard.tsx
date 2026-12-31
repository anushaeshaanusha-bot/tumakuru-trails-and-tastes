import { useTourism } from "@/lib/tourism/store";
import type { Review } from "@/lib/tourism/types";

import { Stars } from "./Stars";

export function ReviewCard({ review, showPlace = false }: { review: Review; showPlace?: boolean }) {
  const { listings } = useTourism();
  const place = review.listingId ? listings.find((l) => l.id === review.listingId) : undefined;
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Stars value={review.rating} />
        {review.sample && (
          <span className="rounded-full bg-sample px-2 py-0.5 text-xs font-semibold text-sample-foreground">
            Sample review
          </span>
        )}
      </div>
      {review.title && <h3 className="text-lg font-semibold">{review.title}</h3>}
      <p className="text-sm leading-relaxed">{review.text}</p>
      {review.photo && <img src={review.photo} alt="" loading="lazy" className="h-40 w-full rounded-lg object-cover" />}
      <p className="mt-auto text-sm text-muted-foreground">
        {review.author} · {review.date}
        {showPlace && <> · {place ? place.name : "Travel story"}</>}
      </p>
    </article>
  );
}
