import { createFileRoute } from "@tanstack/react-router";

import { ListingCard } from "@/components/site/ListingCard";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { seo } from "@/lib/seo";
import { publicListings, searchListings } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => {
    const q = typeof s["q"] === "string" ? s["q"] : "";
    return q ? { q } : {};
  },
  head: () => seo("Search", "Search attractions, local food, homestays and guides across Tumakuru district."),
  component: SearchPage,
});

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const { listings } = useTourism();
  const results = searchListings(publicListings(listings), q);
  return (
    <>
      <PageHeader eyebrow="Search" title={q ? `Results for “${q}”` : "Everything in Tumakuru"}>
        {results.length} {results.length === 1 ? "match" : "matches"} across attractions, food, stays and guides.
      </PageHeader>
      <Section>
        {results.length === 0 ? (
          <p className="text-muted-foreground">Nothing matched. Try a place name, a dish, or a taluk such as Madhugiri.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
