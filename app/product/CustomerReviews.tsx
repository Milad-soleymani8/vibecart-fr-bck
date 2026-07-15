"use client";
import React, { useState } from "react";
import { Star, ChevronDown } from "lucide-react";

interface Review {
  initial: string;
  name: string;
  verified: boolean;
  rating: number;
  title: string;
  comment: string;
}

const ratingBreakdown = [
  { stars: 5, percent: 71, count: 864 },
  { stars: 4, percent: 27, count: 332 },
  { stars: 3, percent: 2, count: 23 },
  { stars: 2, percent: 0, count: 0 },
  { stars: 1, percent: 0, count: 2 },
];

const reviews: Review[] = [
  {
    initial: "S",
    name: "Alex M.",
    verified: true,
    rating: 5,
    title: "Soo gorgeous 😍❤️",
    comment: "The best perfume of VibeCart, Really AMAZING!!! ❤️",
  },
  {
    initial: "R",
    name: "Monika R.",
    verified: true,
    rating: 5,
    title: "Good",
    comment: "Best Perfume I used ❤️",
  },
];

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

const CustomerReviews: React.FC = () => {
  const [sortBy, setSortBy] = useState<SortOption>("most recent");

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "highest rated") return b.rating - a.rating;
    if (sortBy === "lowest rated") return a.rating - b.rating;
    return 0;
  });

  return (
    <section className="w-full bg-white px-4 py-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-12">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900">
            Customer Reviews
          </h2>

          <div className="mt-3 flex items-center gap-2">
            <StarRow rating={4} size={20} />
            <span className="text-lg font-semibold text-neutral-900">4.4</span>
          </div>

          <p className="mt-1 text-sm text-slate-500">Based on 1221 reviews</p>

          <div className="mt-5 space-y-2">
            {ratingBreakdown.map((row) => (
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

          <button className="mt-5 text-sm text-blue-600 hover:underline">
            See all reviews
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <button className="bg-black text-white text-sm font-semibold px-5 py-2.5 hover:bg-neutral-800 transition-colors">
              Leave a Review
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

          <div className="mt-6 divide-y divide-neutral-200">
            {sortedReviews.map((review, i) => (
              <div key={i} className="py-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-200 flex items-center justify-center text-sm font-semibold text-neutral-700 shrink-0">
                    {review.initial}
                  </div>
                  <span className="font-semibold text-neutral-900 text-sm">
                    {review.name}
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

                <p className="mt-2 text-sm sm:text-base text-neutral-900">
                  {review.title}
                </p>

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
