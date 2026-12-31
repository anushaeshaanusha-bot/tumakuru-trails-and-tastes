import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ListingForm } from "@/components/site/ListingForm";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { seo } from "@/lib/seo";
import { useTourism } from "@/lib/tourism/store";
import { KIND_LABEL, type Listing, type Moderation } from "@/lib/tourism/types";

export const Route = createFileRoute("/provider")({
  head: () => seo("Provider dashboard", "Manage your Explore Tumakuru listings and read enquiries from travellers."),
  component: ProviderPage,
});

const MODERATION_TEXT: Record<Moderation, string> = {
  pending: "Waiting for admin approval",
  approved: "Live on the site",
  rejected: "Not approved — edit and contact us",
};

function ProviderPage() {
  const { listings, enquiries, currentProviderId, updateListing, removeListing } = useTourism();
  const [editing, setEditing] = useState<Listing | null>(null);
  const mine = listings.filter((l) => l.ownerId === currentProviderId);
  const myEnquiries = enquiries.filter((e) => mine.some((l) => l.id === e.listingId));

  return (
    <>
      <PageHeader eyebrow="Provider dashboard" title="Your listings">
        This is a demonstration account. Sign-in for real owners will be added when the site is connected to a database.
      </PageHeader>
      <Section className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold">Listings ({mine.length})</h2>
            <Button asChild>
              <Link to="/register">Add a listing</Link>
            </Button>
          </div>
          {mine.length === 0 && <p className="text-muted-foreground">You have no listings yet.</p>}
          <ul className="grid gap-4">
            {mine.map((l) => (
              <li key={l.id} className="grid gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:grid-cols-[8rem_minmax(0,1fr)]">
                <img src={l.image} alt="" className="aspect-[3/2] w-full rounded-lg object-cover sm:w-32" />
                <div className="grid min-w-0 gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-lg font-semibold">{l.name}</h3>
                    <StatusBadge listing={l} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {KIND_LABEL[l.kind]} · {l.taluk} · <strong className="text-foreground">{MODERATION_TEXT[l.moderation]}</strong>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setEditing(l)}>
                      <Pencil /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => {
                        removeListing(l.id);
                        toast.success(`${l.name} removed`);
                      }}
                    >
                      <Trash2 /> Remove
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Enquiries ({myEnquiries.length})</h2>
          {myEnquiries.length === 0 && <p className="text-muted-foreground">No enquiries yet.</p>}
          <ul className="grid gap-3">
            {myEnquiries.map((e) => (
              <li key={e.id} className="rounded-2xl border border-border bg-card p-4 text-sm shadow-soft">
                <p className="font-semibold">
                  {e.name} <span className="font-normal text-muted-foreground">· {e.date}</span>
                </p>
                <p className="text-muted-foreground">
                  About {listings.find((l) => l.id === e.listingId)?.name} · {e.contact}
                </p>
                <p className="mt-2">{e.message}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Edit listing</DialogTitle>
            <DialogDescription>Changes to a verified listing need to be checked again.</DialogDescription>
          </DialogHeader>
          {editing && (
            <ListingForm
              key={editing.id}
              kinds={[editing.kind]}
              initial={editing}
              submitLabel="Save changes"
              onSubmit={(fields) => {
                updateListing(editing.id, { ...fields, verified: false });
                toast.success("Listing updated");
                setEditing(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
