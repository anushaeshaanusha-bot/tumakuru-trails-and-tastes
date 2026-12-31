import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_IMAGE } from "@/lib/tourism/seed";
import {
  ATTRACTION_CATEGORIES,
  KIND_LABEL,
  TALUKS,
  type AttractionCategory,
  type Listing,
  type ListingKind,
} from "@/lib/tourism/types";

/** The fields a form can set; ownership and moderation are decided by the caller. */
export type ListingFields = Omit<
  Listing,
  "id" | "moderation" | "verified" | "sample" | "ownerId" | "featured" | "hiddenGem" | "imageCredit" | "imageSourceUrl"
>;

const TAG_LABEL: Record<ListingKind, string> = {
  attraction: "Highlights",
  food: "Specialities",
  stay: "Amenities",
  guide: "Services offered",
};

const split = (s: string) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

interface Props {
  kinds: ListingKind[];
  initial?: Listing;
  /** admins can also set the exact map position */
  showCoordinates?: boolean;
  submitLabel: string;
  onSubmit: (fields: ListingFields) => void;
}

export function ListingForm({ kinds, initial, showCoordinates = false, submitLabel, onSubmit }: Props) {
  const [kind, setKind] = useState<ListingKind>(initial?.kind ?? kinds[0] ?? "food");
  const [name, setName] = useState(initial?.name ?? "");
  const [tagline, setTagline] = useState(initial?.tagline ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [taluk, setTaluk] = useState(initial?.taluk ?? "Tumakuru");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [tags, setTags] = useState(initial?.tags.join(", ") ?? "");
  const [priceNote, setPriceNote] = useState(initial?.priceNote ?? "");
  const [languages, setLanguages] = useState(initial?.languages.join(", ") ?? "");
  const [years, setYears] = useState(String(initial?.experienceYears ?? ""));
  const [category, setCategory] = useState<AttractionCategory>(initial?.category ?? "Heritage");
  const [timings, setTimings] = useState(initial?.timings ?? "");
  const [entryFee, setEntryFee] = useState(initial?.entryFee ?? "");
  const [feeVerified, setFeeVerified] = useState(initial?.feeVerified ?? false);
  const [lat, setLat] = useState(initial ? String(initial.lat) : "");
  const [lng, setLng] = useState(initial ? String(initial.lng) : "");
  const [image, setImage] = useState<string | null>(initial?.image ?? null);

  const isAttraction = kind === "attraction";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const centre = TALUKS.find((t) => t.name === taluk) ?? TALUKS[0];
    const talukMoved = initial !== undefined && initial.taluk !== taluk;
    const pick = (typed: string, previous: number | undefined, fallback: number) => {
      const n = Number(typed);
      if (showCoordinates && typed.trim() !== "" && Number.isFinite(n)) return n;
      return previous !== undefined && !talukMoved ? previous : fallback;
    };
    onSubmit({
      kind,
      name: name.trim(),
      tagline: tagline.trim(),
      description: description.trim(),
      image: image ?? DEFAULT_IMAGE[kind],
      taluk,
      address: address.trim(),
      lat: pick(lat, initial?.lat, centre?.lat ?? 13.34),
      lng: pick(lng, initial?.lng, centre?.lng ?? 77.1),
      phone: phone.trim(),
      email: email.trim(),
      tags: split(tags),
      priceNote: priceNote.trim(),
      category: isAttraction ? category : null,
      timings: isAttraction ? timings.trim() : "",
      entryFee: isAttraction ? entryFee.trim() : "",
      feeVerified: isAttraction && feeVerified,
      languages: kind === "guide" ? split(languages) : [],
      experienceYears: kind === "guide" ? Math.max(0, Math.round(Number(years) || 0)) : 0,
    });
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {kinds.length > 1 && (
          <div className="grid gap-1.5">
            <Label htmlFor="lf-kind">Type of listing</Label>
            <Select value={kind} onValueChange={(v) => setKind(v as ListingKind)}>
              <SelectTrigger id="lf-kind">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {kinds.map((k) => (
                  <SelectItem key={k} value={k}>
                    {KIND_LABEL[k]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        <div className="grid gap-1.5">
          <Label htmlFor="lf-name">{kind === "guide" ? "Your name" : "Name"}</Label>
          <Input id="lf-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        {isAttraction && (
          <div className="grid gap-1.5">
            <Label htmlFor="lf-category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as AttractionCategory)}>
              <SelectTrigger id="lf-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ATTRACTION_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="lf-tagline">One-line summary</Label>
        <Input id="lf-tagline" required maxLength={120} value={tagline} onChange={(e) => setTagline(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="lf-description">Description</Label>
        <Textarea id="lf-description" required rows={4} maxLength={1500} value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="lf-taluk">Taluk</Label>
          <Select value={taluk} onValueChange={setTaluk}>
            <SelectTrigger id="lf-taluk">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TALUKS.map((t) => (
                <SelectItem key={t.name} value={t.name}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="lf-address">Address or landmark</Label>
          <Input id="lf-address" required maxLength={160} value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
      </div>
      {showCoordinates && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="lf-lat">Map latitude</Label>
            <Input id="lf-lat" inputMode="decimal" placeholder="e.g. 13.3737" value={lat} onChange={(e) => setLat(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="lf-lng">Map longitude</Label>
            <Input id="lf-lng" inputMode="decimal" placeholder="e.g. 77.2079" value={lng} onChange={(e) => setLng(e.target.value)} />
          </div>
        </div>
      )}
      {isAttraction ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="lf-timings">Timings</Label>
            <Input id="lf-timings" maxLength={120} value={timings} onChange={(e) => setTimings(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="lf-fee">Entry fee</Label>
            <Input id="lf-fee" maxLength={120} value={entryFee} onChange={(e) => setEntryFee(e.target.value)} />
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={feeVerified} onCheckedChange={(v) => setFeeVerified(v === true)} />
              Timings and fee have been verified
            </label>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="lf-phone">Phone</Label>
            <Input id="lf-phone" required type="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="lf-email">Email (optional)</Label>
            <Input id="lf-email" type="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
      )}
      {kind === "guide" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="lf-languages">Languages (comma separated)</Label>
            <Input id="lf-languages" required maxLength={120} placeholder="Kannada, English" value={languages} onChange={(e) => setLanguages(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="lf-years">Years of experience</Label>
            <Input id="lf-years" required type="number" min={0} max={70} value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="lf-tags">{TAG_LABEL[kind]} (comma separated)</Label>
          <Input id="lf-tags" maxLength={200} value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
        {!isAttraction && (
          <div className="grid gap-1.5">
            <Label htmlFor="lf-price">Price guide</Label>
            <Input id="lf-price" maxLength={80} placeholder="e.g. From ₹1,500 per night" value={priceNote} onChange={(e) => setPriceNote(e.target.value)} />
          </div>
        )}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="lf-photo">Photo (optional)</Label>
        <Input
          id="lf-photo"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setImage(URL.createObjectURL(file));
          }}
        />
      </div>
      <Button type="submit" size="lg" className="justify-self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
