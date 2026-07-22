"use client";
import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { CiInstagram } from "react-icons/ci";
import { useActiveTestimonials } from "@/hooks/useTestimonials";

const ReviewCarousel: React.FC = () => {
  const { data: testimonials, isPending } = useActiveTestimonials();
  const [index, setIndex] = useState(0);

  const total = testimonials?.length ?? 0;
  const current = testimonials?.[index];

  const goPrev = () => {
    if (total === 0) return;
    setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    if (total === 0) return;
    setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  if (isPending) {
    return (
      <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
        <div className="h-8 w-80 mx-auto mb-10 bg-neutral-100 animate-pulse rounded" />
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-[200px] h-[200px] rounded-full bg-neutral-100 animate-pulse" />
          <div className="mt-6 h-24 w-full max-w-md bg-neutral-100 animate-pulse rounded" />
        </div>
      </section>
    );
  }

  if (!testimonials || testimonials.length === 0 || !current) return null;

  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
      <h2 className="text-center font-serif font-bold text-xl sm:text-[26px] tracking-tight text-neutral-900 mb-10">
        WHAT OUR CUSTOMERS HAVE TO SAY
      </h2>

      <div className="relative max-w-2xl mx-auto flex items-center">
        {/* Prev button */}
        <button
          onClick={goPrev}
          aria-label="Previous testimonial"
          className="flex absolute left-0 sm:-left-8 lg:-left-12 items-center justify-center w-9 h-9 text-neutral-800 hover:text-neutral-500 transition-colors"
        >
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>

        <div className="flex flex-col items-center text-center w-full px-4 sm:px-6">
          {/* Profile image */}
          <div className="w-[200px] h-[200px] max-w-[45vw] max-h-[45vw] sm:max-w-none sm:max-h-none rounded-full overflow-hidden border border-neutral-200">
            {current.image && (
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Stars */}
          <div className="flex gap-1 mt-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={22}
                className={
                  i < current.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-neutral-200 text-neutral-200"
                }
              />
            ))}
          </div>

          {/* Comment */}
          <p className="mt-4 text-sm sm:text-base text-neutral-800 max-w-md leading-relaxed">
            {current.comment}
          </p>

          {/* Name */}
          <p className="mt-6 font-serif font-bold text-lg text-neutral-900">
            {current.name}
          </p>

          {/* Instagram */}
          {current.instagramId && (
            <div className="mt-1 flex items-center gap-1 text-sm text-slate-400">
              <CiInstagram size={14} />
              <span>{current.instagramId}</span>
            </div>
          )}
        </div>

        {/* Next button */}
        <button
          onClick={goNext}
          aria-label="Next testimonial"
          className="flex absolute right-0 sm:-right-8 lg:-right-12 items-center justify-center w-9 h-9 text-neutral-800 hover:text-neutral-500 transition-colors"
        >
          <ChevronRight size={28} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
};

export default ReviewCarousel;
