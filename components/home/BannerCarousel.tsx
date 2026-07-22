"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { useActiveHeroBanners } from "@/hooks/useHeroBanners";

const BannerCarousel = () => {
  const { data: slides, isPending } = useActiveHeroBanners();
  const [current, setCurrent] = useState(0);

  const slideCount = slides?.length ?? 0;

  const nextSlide = () => {
    if (slideCount === 0) return;
    setCurrent((prev) => (prev + 1) % slideCount);
  };

  const prevSlide = () => {
    if (slideCount === 0) return;
    setCurrent((prev) => (prev - 1 + slideCount) % slideCount);
  };

  useEffect(() => {
    if (slideCount <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [slideCount]);

  if (isPending) {
    return <div className="w-full h-[400px] bg-neutral-100 animate-pulse" />;
  }

  if (!slides || slides.length === 0) {
    return null;
  }

  return (
    <section className="w-full flex justify-center">
      <div className="relative w-full max-w-[1900px] overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="min-w-full flex-shrink-0">
              {slide.buttonUrl ? (
                <a href={slide.buttonUrl}>
                  <img
                    src={slide.desktopImage}
                    alt={slide.title ?? "Banner"}
                    className="hidden md:block w-full h-[400px] object-fill"
                  />
                  <img
                    src={slide.mobileImage}
                    alt={slide.title ?? "Banner"}
                    className="block md:hidden w-full h-[420px] object-fill"
                  />
                </a>
              ) : (
                <>
                  <img
                    src={slide.desktopImage}
                    alt={slide.title ?? "Banner"}
                    className="hidden md:block w-full h-[400px] object-fill"
                  />
                  <img
                    src={slide.mobileImage}
                    alt={slide.title ?? "Banner"}
                    className="block md:hidden w-full h-[420px] object-fill"
                  />
                </>
              )}
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrent(index)}
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "bg-white w-8"
                      : "bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default BannerCarousel;
