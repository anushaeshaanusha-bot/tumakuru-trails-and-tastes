import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, MapPin, Navigation, Ticket } from "lucide-react";

import { ListingCard } from "@/components/site/ListingCard";
import { Section } from "@/components/site/PageHeader";
import { ReviewCard } from "@/components/site/ReviewCard";
import { ReviewForm } from "@/components/site/ReviewForm";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TourismMap } from "@/components/site/TourismMap";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { isPublic, nearby, publicReviews } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";

export const Route = createFileRoute("/attractions/$id")({
  head: () => seo("Attraction details", "Description, location, timings, directions and nearby services for this attraction."),
  component: AttractionPage,
});

function AttractionPage() {
  const { id } = Route.useParams();
  const { listings, reviews } = useTourism();
  const place = listings.find((l) => l.id === id && l.kind === "attraction" && isPublic(l));

  if (!place) {
    return (
      <Section className="text-center">
        <h1 className="text-3xl font-semibold">We couldn't find that attraction</h1>
        <Button asChild className="mt-6">
          <Link to="/attractions">Back to all attractions</Link>
        </Button>
      </Section>
    );
  }

  const around = nearby(place, listings, 25, place.id);
  const nearbyAttractions = around.filter((n) => n.listing.kind === "attraction").slice(0, 3);
  const nearbyServices = around.filter((n) => n.listing.kind !== "attraction").slice(0, 3);
  const placeReviews = publicReviews(reviews, place.id);

  return (
    <>
      <div className="relative">
        <img src={place.image} alt={place.name} fetchPriority="high" className="h-[42vh] min-h-72 w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-forest-deep/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 text-primary-foreground sm:px-6">
          <Link to="/attractions" className="inline-flex items-center gap-1 text-sm text-primary-foreground/85 hover:text-primary-foreground">
            <ArrowLeft className="size-4" /> All attractions
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StatusBadge listing={place} />
            {place.category && <span className="text-sm font-medium">{place.category}</span>}
          </div>
          <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">{place.name}</h1>
          <p className="mt-2 max-w-2xl text-lg text-primary-foreground/90">{place.tagline}</p>
        </div>
      </div>
      {place.imageCredit && (
        <p className="mx-auto max-w-6xl px-4 pt-2 text-xs text-muted-foreground sm:px-6">
          {place.imageSourceUrl ? (
            <>
              Photo:{" "}
              <a href={place.imageSourceUrl} target="_blank" rel="noreferrer" className="underline">
                {place.imageCredit}
              </a>
            </>
          ) : (
            place.imageCredit
          )}
        </p>
      )}

      <Section className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid content-start gap-6">
          <p className="text-lg leading-relaxed">{place.description}</p>
          {place.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {place.tags.map((t) => (
                <li key={t} className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <TourismMap listings={[place, ...around.map((n) => n.listing)]} selectedId={place.id} scrollZoom={false} className="h-80" />
          <p className="text-xs text-muted-foreground">Map positions are approximate until verified.</p>
        </div>
        <aside className="grid content-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-semibold">Plan your visit</h2>
          <dl className="grid gap-4 text-sm">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <dt className="font-semibold">Location</dt>
                <dd className="text-muted-foreground">{place.address}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <dt className="font-semibold">Timings</dt>
                <dd className="text-muted-foreground">{place.timings || "Not yet verified"}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Ticket className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <dt className="font-semibold">Entry fee</dt>
                <dd className="text-muted-foreground">
                  {place.entryFee || "Not yet verified"}
                  {place.feeVerified && <span className="ml-2 font-semibold text-verified">✓ verified</span>}
                </dd>
              </div>
            </div>
          </dl>
          <Button asChild size="lg">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation /> Get directions
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/map" search={{ focus: place.id }}>
              See what's nearby on the map
            </Link>
          </Button>
        </aside>
      </Section>

      {nearbyAttractions.length > 0 && (
        <Section className="pt-0">
          <h2 className="mb-6 text-3xl font-semibold">Nearby attractions</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {nearbyAttractions.map((n) => (
              <ListingCard key={n.listing.id} listing={n.listing} distanceKm={n.km} />
            ))}
          </div>
        </Section>
      )}
      {nearbyServices.length > 0 && (
        <Section className="pt-0">
          <h2 className="mb-6 text-3xl font-semibold">Local food, stays and guides nearby</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {nearbyServices.map((n) => (
              <ListingCard key={n.listing.id} listing={n.listing} distanceKm={n.km} />
            ))}
          </div>
        </Section>
      )}

      <Section className="grid gap-8 pt-0 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-semibold">Visitor reviews</h2>
          {placeReviews.length === 0 ? (
            <p className="text-muted-foreground">No reviews yet — be the first to share your visit.</p>
          ) : (
            <div className="grid gap-4">
              {placeReviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="mb-6 text-3xl font-semibold">Share your experience</h2>
          <ReviewForm listingId={place.id} />
        </div>
      </Section>
    </>
  );
}
