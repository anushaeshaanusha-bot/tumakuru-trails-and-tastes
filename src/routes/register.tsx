import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, ClipboardList, Store } from "lucide-react";
import { toast } from "sonner";

import { ListingForm } from "@/components/site/ListingForm";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { seo } from "@/lib/seo";
import { useTourism } from "@/lib/tourism/store";

export const Route = createFileRoute("/register")({
  head: () =>
    seo(
      "Register your local service",
      "Homestay owners, food vendors and tour guides in Tumakuru district can list their service for free.",
    ),
  component: RegisterPage,
});

const STEPS = [
  { icon: ClipboardList, title: "Tell us about your service", text: "Fill in the form — it takes about five minutes." },
  { icon: BadgeCheck, title: "We check the details", text: "An admin reviews your registration before it goes public." },
  { icon: Store, title: "Travellers find you", text: "Your listing appears on the site and map, and enquiries reach your dashboard." },
];

function RegisterPage() {
  const { addListing, currentProviderId } = useTourism();
  const navigate = useNavigate();
  return (
    <>
      <PageHeader eyebrow="For local businesses" title="Register your service">
        Free for homestay owners, food vendors and tour guides across Tumakuru district.
      </PageHeader>
      <Section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <ol className="grid content-start gap-5">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold">
                  {i + 1}. {title}
                </p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-8">
          <ListingForm
            kinds={["stay", "food", "guide"]}
            submitLabel="Submit for approval"
            onSubmit={(fields) => {
              addListing({
                ...fields,
                imageCredit: "",
                imageSourceUrl: "",
                moderation: "pending",
                verified: false,
                sample: false,
                featured: false,
                hiddenGem: false,
                ownerId: currentProviderId,
              });
              toast.success("Registration received", { description: "It is now waiting for admin approval." });
              void navigate({ to: "/provider" });
            }}
          />
        </div>
      </Section>
    </>
  );
}
