import type { LayerGroup, Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState } from "react";

import type { Listing } from "@/lib/tourism/types";
import { cn } from "@/lib/utils";

type Leaflet = typeof import("leaflet");

interface Props {
  listings: Listing[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  userLocation?: { lat: number; lng: number } | null;
  scrollZoom?: boolean;
  className?: string;
}

/** Leaflet map on free OpenStreetMap tiles. Leaflet loads in the browser only. */
export function TourismMap({ listings, selectedId, onSelect, userLocation, scrollZoom = true, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const [L, setL] = useState<Leaflet | null>(null);

  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then((mod) => {
      if (cancelled || !el.current) return;
      const lf = (mod as unknown as { default?: Leaflet }).default ?? mod;
      const m = lf.map(el.current, { scrollWheelZoom: scrollZoom }).setView([13.42, 77.02], 9);
      lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap contributors",
      }).addTo(m);
      layer.current = lf.layerGroup().addTo(m);
      map.current = m;
      setL(lf);
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      layer.current = null;
    };
  }, [scrollZoom]);

  useEffect(() => {
    const group = layer.current;
    if (!L || !group) return;
    group.clearLayers();
    for (const l of listings) {
      const selected = l.id === selectedId;
      L.marker([l.lat, l.lng], {
        title: l.name,
        alt: l.name,
        zIndexOffset: selected ? 1000 : 0,
        icon: L.divIcon({
          className: "",
          html: `<span class="map-pin map-pin-${l.kind}${selected ? " map-pin-selected" : ""}"></span>`,
          iconSize: [26, 26],
          iconAnchor: [13, 26],
        }),
      })
        .bindTooltip(l.name, { direction: "top", offset: [0, -24] })
        .on("click", () => onSelectRef.current?.(l.id))
        .addTo(group);
    }
    if (userLocation) {
      L.circleMarker([userLocation.lat, userLocation.lng], { radius: 8, weight: 3, fillOpacity: 0.9 })
        .bindTooltip("You are here")
        .addTo(group);
    }
  }, [L, listings, selectedId, userLocation]);

  useEffect(() => {
    if (!L || !map.current) return;
    const target = listings.find((l) => l.id === selectedId);
    if (target) map.current.flyTo([target.lat, target.lng], Math.max(map.current.getZoom(), 12), { duration: 0.6 });
    else if (userLocation) map.current.flyTo([userLocation.lat, userLocation.lng], 11, { duration: 0.6 });
    // Only re-centre when the selection or the visitor's position changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [L, selectedId, userLocation]);

  return (
    <div
      ref={el}
      role="application"
      aria-label="Map of Tumakuru district"
      className={cn("h-[420px] w-full overflow-hidden rounded-2xl border border-border bg-muted", className)}
    />
  );
}
