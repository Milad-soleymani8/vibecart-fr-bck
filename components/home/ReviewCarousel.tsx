"use client";
import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { CiInstagram } from "react-icons/ci";

interface Testimonial {
  name: string;
  instagram: string;
  image: string;
  rating: number;
  comment: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Elmira Khakpoor",
    instagram: "Elmira_khakpoor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "VIBECART has set a new standard in the fragrance market, offering scents that feel both luxurious and personal.",
  },
  {
    name: "Sarah Mitchell",
    instagram: "sarah.mitchell",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "The quality is unmatched. Every product feels like it was crafted just for me, and the packaging is stunning.",
  },
  {
    name: "James Carter",
    instagram: "jamescarter_",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    rating: 4,
    comment:
      "Great value for the quality you get. My skin has never felt better since switching to VIBECART products.",
  },
  {
    name: "Priya Sharma",
    instagram: "priya.sharma",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "I'm obsessed with the fragrance collection. Compliments every single time I wear it out.",
  },
  {
    name: "David Nguyen",
    instagram: "davidnguyen",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "Cruelty-free and effective — exactly what I was looking for. VIBECART has earned a loyal customer in me.",
  },
  {
    name: "Olivia Bennett",
    instagram: "olivia.bennett",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    rating: 4,
    comment:
      "Affordable luxury done right. The bath and body range smells incredible and lasts all day long.",
  },
  {
    name: "Marcus Lee",
    instagram: "marcus.lee",
    image:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "Gender neutral scents that actually smell amazing on everyone. VIBECART gets it right every time.",
  },
  {
    name: "Isabella Rossi",
    instagram: "isabella.rossi",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop",
    rating: 5,
    comment:
      "From the first spritz I was hooked. The customer service is just as wonderful as the products themselves.",
  },
];

const ReviewCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);

  const total = testimonials.length;
  const current = testimonials[index];

  const goPrev = () => {
    setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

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
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover"
            />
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
          <div className="mt-1 flex items-center gap-1 text-sm text-slate-400">
            <CiInstagram size={14} />
            <span>{current.instagram}</span>
          </div>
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
