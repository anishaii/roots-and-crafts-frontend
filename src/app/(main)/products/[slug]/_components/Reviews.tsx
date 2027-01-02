"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import Stars from "@/components/Stars";
import { Button } from "@/components/ui/button";
import { handleGetReviews } from "@/lib/actions/review-action";
import { formatDate } from "@/lib/utils";
import type { Review } from "@/types/review";

// "firstPage" is null when the reviews could not be loaded.
export default function Reviews({
  slug,
  average,
  total,
  firstPage,
}: {
  slug: string;
  average: number;
  total: number;
  firstPage: Review[] | null;
}) {
  const [reviews, setReviews] = useState(firstPage ?? []);
  const [page, setPage] = useState(1);
  const [finished, setFinished] = useState(false);
  const [pending, startTransition] = useTransition();

  const showMore = () =>
    startTransition(async () => {
      const result = await handleGetReviews(slug, page + 1).catch(() => null);
      if (!result?.success || !result.data) {
        return void toast.error(result?.message ?? "Something went wrong. Please try again.");
      }
      // a review written in the meantime moves the others up, so one can arrive twice
      const added = result.data.filter((review) => !reviews.some((shown) => shown._id === review._id));
      setReviews([...reviews, ...added]);
      setPage(page + 1);
      if (result.data.length === 0) setFinished(true);
    });

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-20 pt-10">
      <h2 id="reviews-title" className="block-title">
        Reviews
      </h2>

      {!firstPage ? (
        <p className="mt-3 text-muted-foreground">The reviews can&apos;t be shown right now.</p>
      ) : reviews.length === 0 ? (
        <p className="mt-3 text-muted-foreground">
          No reviews yet. Buyers can write one after their craft is delivered.
        </p>
      ) : (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <Stars rating={average} />
            <span className="font-semibold">{average} out of 5</span>
            <span className="text-muted-foreground">
              Based on {total} {total === 1 ? "review" : "reviews"}
            </span>
          </div>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <li key={review._id} className="rounded-lg border border-border p-5 text-sm">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted font-heading text-base font-semibold"
                  >
                    {[...review.name][0]}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{review.name}</p>
                    <p className="text-muted-foreground">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <Stars rating={review.rating} />
                </div>
                <p className="mt-3 break-words whitespace-pre-line text-muted-foreground">{review.text}</p>
              </li>
            ))}
          </ul>
          {reviews.length < total && !finished && (
            <Button variant="outline" className="mt-6" disabled={pending} onClick={showMore}>
              Show more reviews
            </Button>
          )}
        </>
      )}
    </section>
  );
}
