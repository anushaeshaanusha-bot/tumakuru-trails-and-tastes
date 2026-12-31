import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { publicListings } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";

import { StarPicker } from "./Stars";

const GENERAL = "general";

/** listingId fixed = review of that listing; omitted = visitor picks a place or shares a general story. */
export function ReviewForm({ listingId }: { listingId?: string }) {
  const { listings, addReview } = useTourism();
  const [target, setTarget] = useState(listingId ?? GENERAL);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [photo, setPhoto] = useState<string | null>(null);
  const [fileKey, setFileKey] = useState(0);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    addReview({
      listingId: target === GENERAL ? null : target,
      author: author.trim(),
      title: title.trim(),
      text: text.trim(),
      rating,
      photo,
    });
    toast.success("Thank you! Your review was sent for checking.", {
      description: "It appears on the site once an admin approves it.",
    });
    setAuthor("");
    setTitle("");
    setText("");
    setRating(5);
    setPhoto(null);
    setFileKey((k) => k + 1);
  };

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
      {listingId === undefined && (
        <div className="grid gap-1.5">
          <Label htmlFor="rev-target">What is it about?</Label>
          <Select value={target} onValueChange={setTarget}>
            <SelectTrigger id="rev-target">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={GENERAL}>A general travel story</SelectItem>
              {publicListings(listings).map((l) => (
                <SelectItem key={l.id} value={l.id}>
                  {l.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="rev-author">Your name</Label>
          <Input id="rev-author" required maxLength={60} value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="rev-title">Title (optional)</Label>
          <Input id="rev-title" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label>Your rating</Label>
        <StarPicker value={rating} onChange={setRating} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="rev-text">Your experience</Label>
        <Textarea id="rev-text" required rows={4} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="rev-photo">Add a photo (optional)</Label>
        <Input
          key={fileKey}
          id="rev-photo"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            setPhoto(file ? URL.createObjectURL(file) : null);
          }}
        />
        {photo && <img src={photo} alt="Your upload" className="mt-1 h-28 w-40 rounded-lg object-cover" />}
      </div>
      <Button type="submit" className="justify-self-start">
        Submit for review
      </Button>
    </form>
  );
}
