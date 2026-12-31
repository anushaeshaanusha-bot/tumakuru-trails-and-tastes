import { createFileRoute } from "@tanstack/react-router";
import { LocateFixed } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ListingCard } from "@/components/site/ListingCard";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { TourismMap } from "@/components/site/TourismMap";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { nearby, publicListings } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";
import type { ListingKind } from "@/lib/tourism/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  validateSearch: (s: Record<string, unknown>): { focus?: string } => {
    const focus = typeof s["focus"] === "string" ? s["focus"] : "";
    return focus ? { focus } : {};
  },
  head: () =>
    seo(
      "Interactive tourism map",
      "See Tumakuru's attractions, local food, homestays and guides on one map and discover what is nearby.",
    ),
  component: MapPage,
});

const KINDS: ListingKind[] = ["attraction", "food", "stay", "guide"];
const PLURAL: Record<ListingKind, string> = {
  attraction: "Attractions",
  food: "Local food",
  stay: "Homestays",
  guide: "Tour guides",
};
const RADIUS_KM = 20;

function MapPage() {
  const { focus } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { listings } = useTourism();
  const [kinds, setKinds] = useState<ListingKind[]>(KINDS);
  const [me, setMe] = useState<{ lat: number; lng: number } | null>(null);

  const visible = publicListings(listings).filter((l) => kinds.includes(l.kind));
  const selected = visible.find((l) => l.id === focus) ?? null;
  const origin = selected ?? me;
  const around = origin ? nearby(origin, visible, RADIUS_KM, selected?.id) : [];

  const select = (id: string) => void navigate({ to: ".", search: { focus: id }, replace: true });
  const toggle = (k: ListingKind) =>
    setKinds((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));

  const locate = () => {
    if (!("geolocation" in navigator)) {
      toast.error("Your browser can't share your location.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMe({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        void navigate({ to: ".", search: {}, replace: true });
      },
      () => toast.error("We couldn't get your location. Tap a pin on the map instead."),
    );
  };

  return (
    <>
      <PageHeader eyebrow="Interactive map" title="Discover what's nearby">
        Tap a pin to see details and everything within {RADIUS_KM} km of it — or use your own location.
      </PageHeader>
      <Section>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kinds.includes(k)}
              onClick={() => toggle(k)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                kinds.includes(k) ? "border-foreground/20 bg-card" : "border-border bg-muted text-muted-foreground line-through",
              )}
            >
              <span className={`map-pin map-pin-${k} !size-3.5 !border-2 !shadow-none`} aria-hidden />
              {PLURAL[k]}
            </button>
          ))}
          <Button variant="outline" className="ml-auto rounded-full" onClick={locate}>
            <LocateFixed /> Near me
          </Button>
        </div>
        <TourismMap listings={visible} selectedId={selected?.id ?? null} onSelect={select} userLocation={me} className="h-[60vh] min-h-96" />
        <p className="mt-2 text-xs text-muted-foreground">Pin positions are approximate until verified.</p>

        {selected && (
          <div className="mt-10">
            <h2 className="mb-6 text-3xl font-semibold">Selected</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ListingCard listing={selected} />
            </div>
          </div>
        )}
        <div className="mt-10">
          <h2 className="mb-6 text-3xl font-semibold">
            {selected ? `Within ${RADIUS_KM} km of ${selected.name}` : me ? `Within ${RADIUS_KM} km of you` : "Everything on the map"}
          </h2>
          {origin && around.length === 0 ? (
            <p className="text-muted-foreground">Nothing else listed within {RADIUS_KM} km yet.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {origin
                ? around.map((n) => <ListingCard key={n.listing.id} listing={n.listing} distanceKm={n.km} />)
                : visible.map((l) => <ListingCard key={l.id} listing={l} />)}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
