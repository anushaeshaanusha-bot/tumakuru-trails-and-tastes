import { BadgeCheck, CircleDashed, FlaskConical } from "lucide-react";

import { listingStatus } from "@/lib/tourism/logic";
import type { Listing } from "@/lib/tourism/types";
import { cn } from "@/lib/utils";

const STYLE = {
  verified: {
    label: "Verified",
    icon: BadgeCheck,
    cls: "bg-verified text-verified-foreground",
    hint: "Details checked by the Explore Tumakuru team",
  },
  sample: {
    label: "Sample listing",
    icon: FlaskConical,
    cls: "bg-sample text-sample-foreground",
    hint: "Demonstration data, not a real business",
  },
  unverified: {
    label: "Not yet verified",
    icon: CircleDashed,
    cls: "bg-card text-foreground border border-border",
    hint: "Details have not been checked yet",
  },
} as const;

export function StatusBadge({ listing, className }: { listing: Listing; className?: string }) {
  const s = STYLE[listingStatus(listing)];
  const Icon = s.icon;
  return (
    <span
      title={s.hint}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-xs",
        s.cls,
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      {s.label}
    </span>
  );
}
