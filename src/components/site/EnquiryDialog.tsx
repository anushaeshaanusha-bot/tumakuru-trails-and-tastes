import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTourism } from "@/lib/tourism/store";
import type { Listing } from "@/lib/tourism/types";

export function EnquiryDialog({ listing, children }: { listing: Listing; children: ReactNode }) {
  const { addEnquiry } = useTourism();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    addEnquiry({
      listingId: listing.id,
      name: name.trim(),
      contact: contact.trim(),
      message: message.trim(),
    });
    toast.success(`Enquiry sent to ${listing.name}`, {
      description: "It now appears in the owner's dashboard.",
    });
    setOpen(false);
    setName("");
    setContact("");
    setMessage("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {listing.kind === "stay" ? "Booking enquiry" : "Send an enquiry"}
          </DialogTitle>
          <DialogDescription>
            To {listing.name}, {listing.taluk}
            {listing.sample ? " — this is a sample listing, so nobody will actually reply." : ""}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="enq-name">Your name</Label>
            <Input id="enq-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="enq-contact">Phone or email</Label>
            <Input id="enq-contact" required maxLength={120} value={contact} onChange={(e) => setContact(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="enq-message">Message</Label>
            <Textarea
              id="enq-message"
              required
              maxLength={1000}
              rows={4}
              placeholder={listing.kind === "stay" ? "Dates, number of guests, any questions…" : "What would you like to ask?"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <Button type="submit">Send enquiry</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
