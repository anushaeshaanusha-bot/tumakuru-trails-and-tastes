import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { ListingCard } from "@/components/site/ListingCard";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { Input } from "@/components/ui/input";
import { seo } from "@/lib/seo";
import { publicListings, searchListings } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";
import { ATTRACTION_CATEGORIES } from "@/lib/tourism/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/attractions/")({
  validateSearch: (s: Record<string, unknown>): { q?: string; category?: string } => {
    const q = typeof s["q"] === "string" ? s["q"] : "";
    const category = typeof s["category"] === "string" ? s["category"] : "";
    return { ...(q ? { q } : {}), ...(category ? { category } : {}) };
  },
  head: () =>
    seo(
      "Tourist attractions",
      "Heritage sites, temples, forts, hills and wildlife spots across Tumakuru district, with locations and directions.",
    ),
  component: AttractionsPage,
});

function AttractionsPage() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { listings } = useTourism();
  const all = publicListings(listings).filter((l) => l.kind === "attraction");
  const shown = searchListings(all, q).filter((l) => !category || l.category === category);

  const setCategory = (c: string) =>
    void navigate({ to: ".", search: { ...(q ? { q } : {}), ...(c ? { category: c } : {}) } });

  return (
    <>
      <PageHeader eyebrow="Tourist attractions" title="Places to see in Tumakuru">
        Real places across the district. Timings and entry fees are shown only once verified — until then, please confirm
        locally.
      </PageHeader>
      <Section>
        <div className="mb-8 grid gap-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              aria-label="Search attractions"
              placeholder="Search by name, taluk or highlight"
              className="pl-9"
              value={q}
              onChange={(e) =>
                void navigate({
                  to: ".",
                  replace: true,
                  search: { ...(e.target.value ? { q: e.target.value } : {}), ...(category ? { category } : {}) },
                })
              }
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["", ...ATTRACTION_CATEGORIES].map((c) => (
              <button
                key={c || "all"}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  category === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-accent",
                )}
              >
                {c || "All"}
              </button>
            ))}
          </div>
        </div>
        {shown.length === 0 ? (
          <p className="text-muted-foreground">No attractions match these filters yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
