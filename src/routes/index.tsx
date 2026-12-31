import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Bird, Castle, Landmark, Mountain, ScrollText, Search, Waves } from "lucide-react";
import { useState, type FormEvent } from "react";

import heroImage from "@/assets/hero.jpg";
import { ListingCard } from "@/components/site/ListingCard";
import { Section } from "@/components/site/PageHeader";
import { ReviewCard } from "@/components/site/ReviewCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { seo } from "@/lib/seo";
import { publicListings, publicReviews } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";
import type { AttractionCategory } from "@/lib/tourism/types";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Community tourism guide to Tumakuru district",
      "Find Tumakuru's hills, forts, temples and wildlife, plus local food, homestays and guides run by the community.",
    ),
  component: Index,
});

const CATEGORIES: { name: AttractionCategory; icon: typeof Landmark; blurb: string }[] = [
  { name: "Heritage", icon: ScrollText, blurb: "Hoysala temples & old villages" },
  { name: "Temples", icon: Landmark, blurb: "Mathas and pilgrim shrines" },
  { name: "Forts", icon: Castle, blurb: "Hill forts and bastions" },
  { name: "Hills", icon: Mountain, blurb: "Treks and sunrise points" },
  { name: "Nature & Wildlife", icon: Bird, blurb: "Blackbuck, storks & springs" },
  { name: "Lakes & Dams", icon: Waves, blurb: "Reservoirs and sunsets" },
];

function SectionTitle({ eyebrow, title, to, cta }: { eyebrow: string; title: string; to?: "/attractions" | "/food" | "/stays" | "/guides" | "/community"; cta?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-earth">{eyebrow}</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">{title}</h2>
      </div>
      {to && (
        <Button asChild variant="ghost">
          <Link to={to}>
            {cta} <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  );
}

function Index() {
  const { listings, reviews } = useTourism();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const visible = publicListings(listings);
  const attractions = visible.filter((l) => l.kind === "attraction");
  const featured = attractions.filter((l) => l.featured).slice(0, 4);
  const gems = attractions.filter((l) => l.hiddenGem).slice(0, 3);
  const services = (["food", "stay", "guide"] as const).flatMap((k) => visible.filter((l) => l.kind === k).slice(0, 1));
  const stories = publicReviews(reviews).slice(0, 3);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void navigate({ to: "/search", search: q.trim() ? { q: q.trim() } : {} });
  };

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Sunrise over the forested granite hills of Tumakuru district"
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep/90 via-forest-deep/60 to-forest-deep/10" />
        <div className="mx-auto max-w-6xl px-4 py-24 text-primary-foreground sm:px-6 sm:py-32 lg:py-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-sample">Tumakuru district, Karnataka</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Hills, heritage and the people who call them home
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/90">
            One place to find Tumakuru's attractions — and the local kitchens, homestays and guides who make a visit
            worthwhile.
          </p>
          <form onSubmit={submit} role="search" className="mt-8 flex max-w-xl gap-2 rounded-full bg-card p-2 shadow-soft">
            <label htmlFor="home-search" className="sr-only">
              Search destinations and services
            </label>
            <div className="flex min-w-0 flex-1 items-center gap-2 pl-3 text-foreground">
              <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              <Input
                id="home-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search forts, temples, thatte idli, homestays…"
                className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button type="submit" size="lg" className="rounded-full">
              Search
            </Button>
          </form>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link to="/attractions">Browse attractions</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground">
              <Link to="/map">Open the map</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section>
        <SectionTitle eyebrow="Explore by interest" title="What are you in the mood for?" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map(({ name, icon: Icon, blurb }) => (
            <li key={name}>
              <Link
                to="/attractions"
                search={{ category: name }}
                className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-primary hover:bg-accent"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-semibold">{name}</span>
                <span className="text-sm text-muted-foreground">{blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0">
        <SectionTitle eyebrow="Popular destinations" title="Featured attractions" to="/attractions" cta="All attractions" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </Section>

      <div className="bg-secondary/60">
        <Section>
          <SectionTitle eyebrow="Off the usual route" title="Hidden gems locals love" />
          <div className="grid gap-6 md:grid-cols-3">
            {gems.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </Section>
      </div>

      <Section>
        <SectionTitle eyebrow="Community tourism" title="Eat, stay and explore with locals" />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="outline"><Link to="/food">All local food</Link></Button>
          <Button asChild variant="outline"><Link to="/stays">All homestays</Link></Button>
          <Button asChild variant="outline"><Link to="/guides">All guides</Link></Button>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid items-center gap-8 rounded-3xl bg-earth p-8 text-earth-foreground sm:p-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Run a homestay, eatery or guiding service?</h2>
            <p className="mt-3 max-w-xl text-earth-foreground/85">
              Listing is free. Tell us about your service, and once our team has checked the details, travellers can
              find you on the map and send enquiries directly.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to="/register">
              Register your service <ArrowRight />
            </Link>
          </Button>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionTitle eyebrow="From travellers" title="Stories and reviews" to="/community" cta="Share yours" />
        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((r) => (
            <ReviewCard key={r.id} review={r} showPlace />
          ))}
        </div>
      </Section>
    </>
  );
}
