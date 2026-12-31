import { createFileRoute, Link } from "@tanstack/react-router";

import { ListingCard } from "@/components/site/ListingCard";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { publicListings } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";

export const Route = createFileRoute("/stays")({
  head: () => seo("Homestays and accommodation", "Homestays and local accommodation in Tumakuru district with amenities, locations and booking enquiries."),
  component: StaysPage,
});

function StaysPage() {
  const { listings } = useTourism();
  const shown = publicListings(listings).filter((l) => l.kind === "stay");
  return (
    <>
      <PageHeader eyebrow="Homestays and accommodation" title="Stay with local families">
        Farm stays, heritage homes and family-run rooms. Send a booking enquiry straight to the host.
      </PageHeader>
      <Section>
        <p className="mb-8 rounded-xl border border-border bg-sample/40 px-4 py-3 text-sm">
          Listings marked <strong>Sample listing</strong> are demonstration data. Real businesses appear with a{" "}
          <strong>Verified</strong> badge once our team has checked their details.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-accent p-6">
          <p className="min-w-0 flex-1 font-medium text-accent-foreground">Offer this service in Tumakuru district? Add your listing for free.</p>
          <Button asChild>
            <Link to="/register">Register your service</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
