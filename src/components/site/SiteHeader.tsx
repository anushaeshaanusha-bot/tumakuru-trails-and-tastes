import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  { to: "/attractions", label: "Attractions" },
  { to: "/food", label: "Local food" },
  { to: "/stays", label: "Homestays" },
  { to: "/guides", label: "Guides" },
  { to: "/map", label: "Map" },
  { to: "/community", label: "Community" },
] as const;

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" className="size-9 rounded-lg" />
      <span className="font-display text-xl font-semibold leading-none">
        Explore <span className="text-primary">Tumakuru</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-40">
      <p className="bg-sample px-4 py-1.5 text-center text-xs font-medium text-sample-foreground">
        Preview version — food, stay and guide listings are sample data. Attraction details are still being verified.
      </p>
      <header className="border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-accent text-accent-foreground" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/register">List your business</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="font-display">Explore Tumakuru</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="grid gap-1 px-4">
                  {[...NAV, { to: "/register", label: "List your business" } as const].map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-accent"
                      activeProps={{ className: "bg-accent text-accent-foreground" }}
                    >
                      {n.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-forest-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-semibold">Explore Tumakuru</p>
          <p className="mt-3 max-w-md text-sm text-primary-foreground/80">
            A community-driven guide to Tumakuru district — connecting travellers with local attractions, family
            kitchens, homestays and guides, so that tourism income stays with local people and heritage is cared for.
          </p>
        </div>
        <nav aria-label="Explore" className="grid content-start gap-2 text-sm">
          <p className="font-semibold">Explore</p>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-primary-foreground/80 hover:text-primary-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="For locals" className="grid content-start gap-2 text-sm">
          <p className="font-semibold">For local businesses</p>
          <Link to="/register" className="text-primary-foreground/80 hover:text-primary-foreground">
            Register your service
          </Link>
          <Link to="/provider" className="text-primary-foreground/80 hover:text-primary-foreground">
            Provider dashboard
          </Link>
          <Link to="/admin" className="text-primary-foreground/80 hover:text-primary-foreground">
            Admin dashboard
          </Link>
        </nav>
      </div>
      <p className="border-t border-primary-foreground/15 px-4 py-4 text-center text-xs text-primary-foreground/70">
        Sample listings are clearly labelled. Always confirm timings and fees locally before travelling.
      </p>
    </footer>
  );
}
