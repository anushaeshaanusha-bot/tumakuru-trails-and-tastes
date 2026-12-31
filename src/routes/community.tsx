import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, Section } from "@/components/site/PageHeader";
import { ReviewCard } from "@/components/site/ReviewCard";
import { ReviewForm } from "@/components/site/ReviewForm";
import { seo } from "@/lib/seo";
import { publicReviews } from "@/lib/tourism/logic";
import { useTourism } from "@/lib/tourism/store";

export const Route = createFileRoute("/community")({
  head: () =>
    seo(
      "Reviews and travel stories",
      "Read and share reviews, ratings, photos and travel experiences from Tumakuru district. Every submission is checked before it appears.",
    ),
  component: CommunityPage,
});

function CommunityPage() {
  const { reviews } = useTourism();
  const shown = publicReviews(reviews);
  return (
    <>
      <PageHeader eyebrow="Reviews and community" title="Stories from the road">
        Share a review, a photo or a whole travel story. Our team checks every submission before it appears, to keep
        information trustworthy.
      </PageHeader>
      <Section className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {shown.map((r) => (
            <ReviewCard key={r.id} review={r} showPlace />
          ))}
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Share your experience</h2>
          <ReviewForm />
        </div>
      </Section>
    </>
  );
}
