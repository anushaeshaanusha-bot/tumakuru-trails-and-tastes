import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { ListingForm } from "@/components/site/ListingForm";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { Stars } from "@/components/site/Stars";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { seo } from "@/lib/seo";
import { useTourism } from "@/lib/tourism/store";
import { KIND_LABEL, type Listing } from "@/lib/tourism/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...seo("Admin dashboard", "Approve registrations, verify listings and moderate reviews.").meta, { name: "robots", content: "noindex" }],
  }),
  component: AdminPage,
});

function Row({ listing, children }: { listing: Listing; children: ReactNode }) {
  return (
    <li className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold">{listing.name}</h3>
          <StatusBadge listing={listing} />
        </div>
        <p className="text-sm text-muted-foreground">
          {listing.kind === "attraction" ? listing.category : KIND_LABEL[listing.kind]} · {listing.taluk}
          {listing.phone && ` · ${listing.phone}`}
          {listing.moderation === "rejected" && " · Rejected"}
        </p>
        <p className="mt-1 text-sm">{listing.tagline}</p>
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </li>
  );
}

function AdminPage() {
  const store = useTourism();
  const { listings, reviews } = store;
  const [editing, setEditing] = useState<Listing | "new" | null>(null);

  const pending = listings.filter((l) => l.moderation === "pending");
  const businesses = listings.filter((l) => l.kind !== "attraction" && l.moderation !== "pending");
  const attractions = listings.filter((l) => l.kind === "attraction");
  const pendingReviews = reviews.filter((r) => r.status === "pending");
  const otherReviews = reviews.filter((r) => r.status !== "pending");

  const verifyButton = (l: Listing) => (
    <Button
      size="sm"
      variant={l.verified ? "outline" : "default"}
      onClick={() => {
        store.setVerified(l.id, !l.verified);
        toast.success(l.verified ? `Verification removed from ${l.name}` : `${l.name} marked as verified`);
      }}
    >
      <BadgeCheck /> {l.verified ? "Remove verification" : "Mark verified"}
    </Button>
  );
  const removeButton = (l: Listing) => (
    <Button
      size="sm"
      variant="ghost"
      className="text-destructive hover:text-destructive"
      aria-label={`Delete ${l.name}`}
      onClick={() => {
        store.removeListing(l.id);
        toast.success(`${l.name} deleted`);
      }}
    >
      <Trash2 />
    </Button>
  );

  return (
    <>
      <PageHeader eyebrow="Admin dashboard" title="Keep information trustworthy">
        Demonstration view, open to everyone for now. It must be placed behind an admin sign-in before the site goes live.
      </PageHeader>
      <Section>
        <Tabs defaultValue="registrations">
          <TabsList className="h-auto flex-wrap justify-start">
            <TabsTrigger value="registrations">Registrations ({pending.length})</TabsTrigger>
            <TabsTrigger value="businesses">Businesses ({businesses.length})</TabsTrigger>
            <TabsTrigger value="attractions">Attractions ({attractions.length})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({pendingReviews.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="registrations" className="mt-6">
            {pending.length === 0 && <p className="text-muted-foreground">No registrations are waiting.</p>}
            <ul className="grid gap-3">
              {pending.map((l) => (
                <Row key={l.id} listing={l}>
                  <Button
                    size="sm"
                    onClick={() => {
                      store.setModeration(l.id, "approved");
                      toast.success(`${l.name} approved and now public`);
                    }}
                  >
                    <Check /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      store.setModeration(l.id, "rejected");
                      toast.success(`${l.name} rejected`);
                    }}
                  >
                    <X /> Reject
                  </Button>
                </Row>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="businesses" className="mt-6">
            <ul className="grid gap-3">
              {businesses.map((l) => (
                <Row key={l.id} listing={l}>
                  {l.moderation === "approved" ? (
                    verifyButton(l)
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => store.setModeration(l.id, "approved")}>
                      <Check /> Approve after all
                    </Button>
                  )}
                  {removeButton(l)}
                </Row>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="attractions" className="mt-6">
            <Button className="mb-4" onClick={() => setEditing("new")}>
              <Plus /> Add attraction
            </Button>
            <ul className="grid gap-3">
              {attractions.map((l) => (
                <Row key={l.id} listing={l}>
                  {verifyButton(l)}
                  <Button size="sm" variant="outline" onClick={() => setEditing(l)}>
                    <Pencil /> Edit
                  </Button>
                  {removeButton(l)}
                </Row>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6 grid gap-8">
            <div>
              <h2 className="mb-3 text-2xl font-semibold">Waiting for a decision</h2>
              {pendingReviews.length === 0 && <p className="text-muted-foreground">Nothing to review.</p>}
              <ul className="grid gap-3">
                {pendingReviews.map((r) => (
                  <li key={r.id} className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <Stars value={r.rating} /> {r.author} · {r.date} ·{" "}
                        {listings.find((l) => l.id === r.listingId)?.name ?? "Travel story"}
                      </p>
                      {r.title && <p className="mt-1 font-semibold">{r.title}</p>}
                      <p className="mt-1 text-sm">{r.text}</p>
                      {r.photo && <img src={r.photo} alt="Submitted by the reviewer" className="mt-2 h-24 w-36 rounded-lg object-cover" />}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => { store.setReviewStatus(r.id, "approved"); toast.success("Review published"); }}>
                        <Check /> Publish
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => { store.setReviewStatus(r.id, "rejected"); toast.success("Review rejected"); }}>
                        <X /> Reject
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-semibold">Already decided</h2>
              <ul className="grid gap-2">
                {otherReviews.map((r) => (
                  <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
                    <p className="min-w-0 truncate">
                      <strong>{r.status === "approved" ? "Published" : "Rejected"}</strong> · {r.author}: {r.text}
                    </p>
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" aria-label={`Delete review by ${r.author}`} onClick={() => store.removeReview(r.id)}>
                      <Trash2 />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </Section>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{editing === "new" ? "Add attraction" : "Edit attraction"}</DialogTitle>
            <DialogDescription>Leave timings or the fee empty if they are not confirmed yet.</DialogDescription>
          </DialogHeader>
          {editing && (
            <ListingForm
              key={editing === "new" ? "new" : editing.id}
              kinds={["attraction"]}
              {...(editing === "new" ? {} : { initial: editing })}
              showCoordinates
              submitLabel={editing === "new" ? "Add attraction" : "Save changes"}
              onSubmit={(fields) => {
                if (editing === "new") {
                  store.addListing({
                    ...fields,
                    imageCredit: "",
                imageSourceUrl: "",
                    moderation: "approved",
                    verified: false,
                    sample: false,
                    featured: false,
                    hiddenGem: false,
                    ownerId: null,
                  });
                  toast.success(`${fields.name} added`);
                } else {
                  store.updateListing(editing.id, {
                    ...fields,
                    ...(fields.image !== editing.image ? { imageCredit: "", imageSourceUrl: "" } : {}),
                  });
                  toast.success(`${fields.name} updated`);
                }
                setEditing(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
