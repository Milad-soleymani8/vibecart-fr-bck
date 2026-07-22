"use client";
import React, { useState } from "react";
import { Star, ChevronDown } from "lucide-react";
import { toast } from "sonner";

import {
  useProductReviews,
  useProductReviewSummary,
  useCreateReview,
} from "@/hooks/useReviews";
import { useMe } from "@/hooks/useAuth";

const sortOptions = ["most recent", "highest rated", "lowest rated"] as const;
type SortOption = (typeof sortOptions)[number];

const StarRow: React.FC<{ rating: number; size?: number }> = ({
  rating,
  size = 16,
}) => {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-neutral-200 text-neutral-200"
          }
        />
      ))}
    </div>
  );
};

const ReviewForm: React.FC<{ slug: string; onDone: () => void }> = ({
  slug,
  onDone,
}) => {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const createReview = useCreateReview(slug);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comment.trim()) {
      toast.error("Please write a comment.");
      return;
    }

    createReview.mutate(
      { rating, title: title.trim() || undefined, comment: comment.trim() },
      {
        onSuccess: () => {
          toast.success("Thanks! Your review will appear after approval.");
          onDone();
        },
        onError: (error) => {
          toast.error(
            error instanceof Error ? error.message : "Something went wrong.",
          );
        },
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 border border-neutral-200 p-4 space-y-3"
    >
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button key={i} type="button" onClick={() => setRating(i + 1)}>
            <Star
              size={22}
              className={
                i < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-neutral-200 text-neutral-200"
              }
            />
          </button>
        ))}
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title (optional)"
        className="w-full border border-neutral-300 px-3 py-2 text-sm focus:outline-none"
      />

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience..."
        rows={3}
        className="w-full border border-neutral-300 px-3 py-2 text-sm focus:outline-none"
      />

      <button
        type="submit"
        disabled={createReview.isPending}
        className="bg-black text-white text-sm font-semibold px-5 py-2.5 hover:bg-neutral-800 transition-colors disabled:opacity-60"
      >
        {createReview.isPending ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

const CustomerReviews: React.FC<{ slug: string }> = ({ slug }) => {
  const [sortBy, setSortBy] = useState<SortOption>("most recent");
  const [isWriting, setIsWriting] = useState(false);

  const { data: user } = useMe();
  const { data: summary } = useProductReviewSummary(slug);
  const { data: reviews = [], isLoading } = useProductReviews(slug);

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "highest rated") return b.rating - a.rating;
    if (sortBy === "lowest rated") return a.rating - b.rating;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  function handleLeaveReviewClick() {
    if (!user) {
      toast.error("Please log in to leave a review.");
      return;
    }

    setIsWriting((prev) => !prev);
  }

  return (
    <section className="w-full bg-white px-4 py-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-12">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900">
            Customer Reviews
          </h2>

          <div className="mt-3 flex items-center gap-2">
            <StarRow rating={Math.round(summary?.average ?? 0)} size={20} />
            <span className="text-lg font-semibold text-neutral-900">
              {(summary?.average ?? 0).toFixed(1)}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Based on {summary?.total ?? 0} reviews
          </p>

          <div className="mt-5 space-y-2">
            {(summary?.breakdown ?? []).map((row) => (
              <div
                key={row.stars}
                className="flex items-center gap-2 text-xs sm:text-sm"
              >
                <div className="flex items-center shrink-0">
                  <StarRow rating={row.stars} size={13} />
                </div>
                <div className="flex-1 h-2 bg-neutral-200 overflow-hidden">
                  <div
                    className="h-full bg-yellow-400"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-9 text-right text-slate-600">
                  {row.percent}%
                </span>
                <span className="w-10 text-right text-slate-400">
                  ({row.count})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <button
              onClick={handleLeaveReviewClick}
              className="bg-black text-white text-sm font-semibold px-5 py-2.5 hover:bg-neutral-800 transition-colors"
            >
              {isWriting ? "Cancel" : "Leave a Review"}
            </button>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none border border-neutral-300 text-sm text-neutral-800 pl-4 pr-9 py-2.5 bg-white cursor-pointer focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
              />
            </div>
          </div>

          {isWriting && (
            <ReviewForm slug={slug} onDone={() => setIsWriting(false)} />
          )}

          <div className="mt-6 divide-y divide-neutral-200">
            {isLoading && (
              <p className="py-5 text-sm text-neutral-500">
                Loading reviews...
              </p>
            )}

            {!isLoading && sortedReviews.length === 0 && (
              <p className="py-5 text-sm text-neutral-500">
                No reviews yet. Be the first to review this product.
              </p>
            )}

            {sortedReviews.map((review) => (
              <div key={review.id} className="py-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-200 flex items-center justify-center text-sm font-semibold text-neutral-700 shrink-0">
                    {review.user.firstName.charAt(0)}
                  </div>
                  <span className="font-semibold text-neutral-900 text-sm">
                    {review.user.firstName} {review.user.lastName.charAt(0)}.
                  </span>
                  {review.verified && (
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-100 px-2 py-0.5">
                      Verified
                    </span>
                  )}
                </div>

                <div className="mt-2">
                  <StarRow rating={review.rating} size={15} />
                </div>

                {review.title && (
                  <p className="mt-2 text-sm sm:text-base text-neutral-900">
                    {review.title}
                  </p>
                )}

                <p className="mt-1 text-sm text-slate-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
