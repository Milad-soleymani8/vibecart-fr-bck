"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    desktop: "/images/slider/desktop-slider-1.png",
    mobile: "/images/slider/mobile-slider-1.png",
    alt: "Slide 1",
  },
  {
    desktop: "/images/slider/desktop-slider-2.png",
    mobile: "/images/slider/mobile-slider-2.png",
    alt: "Slide 2",
  },
  {
    desktop: "/images/slider/desktop-slider-3.png",
    mobile: "/images/slider/mobile-slider-3.png",
    alt: "Slide 3",
  },
  {
    desktop: "/images/slider/desktop-slider-4.png",
    mobile: "/images/slider/mobile-slider-4.png",
    alt: "Slide 4",
  },
];

const BannerCarousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full flex justify-center">
      <div className="relative w-full max-w-[1900px] overflow-hidden">
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="min-w-full flex-shrink-0">
              {/* Desktop */}
              <img
                src={slide.desktop}
                alt={slide.alt}
                className="hidden md:block w-full h-[400px] object-fill"
              />

              {/* Mobile */}
              <img
                src={slide.mobile}
                alt={slide.alt}
                className="block md:hidden w-full h-[420px] object-fill"
              />
            </div>
          ))}
        </div>

        {/* Previous */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
        >
          <ChevronRight size={22} />
        </button>

        {/* Bullets */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                current === index
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BannerCarousel;
