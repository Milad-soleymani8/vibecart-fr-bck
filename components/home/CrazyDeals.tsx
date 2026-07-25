"use client";
import Link from "next/link";
import { useActiveCrazyDeals } from "@/hooks/useCrazyDeals";

export default function CrazyDeals() {
  const { data: deals, isPending } = useActiveCrazyDeals();

  if (isPending) {
    return (
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-64 mx-auto mb-6 bg-neutral-100 animate-pulse rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-[300px] lg:h-[400px] bg-neutral-100 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!deals || deals.length === 0) return null;

  return (
    <section id="Crazy-deals" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl tracking-tight font-semibold text-[26px]">
          Crazy Deals
        </h2>

        <div className="relative">
          <div className="scrollbar-hide flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain lg:grid lg:grid-cols-3 lg:overflow-visible">
            {deals.map((item) => {
              const content = (
                <>
                  <div className="overflow-hidden rounded-2xl relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[300px] lg:h-[400px] object-fill transition-transform duration-500 hover:scale-105"
                    />
                    {item.discountText && (
                      <span className="absolute bottom-0 left-0 rounded bg-neutral-700 px-2 py-1 text-[11px] font-semibold text-white">
                        {item.discountText}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-center font-serif text-sm font-medium uppercase tracking-[0.12em]">
                    {item.title}
                  </h3>
                </>
              );

              return (
                <article
                  key={item.id}
                  className="snap-start shrink-0 basis-[88%] sm:basis-[70%] md:basis-[45%] lg:basis-auto lg:min-w-0"
                >
                  {item.buttonUrl ? (
                    <Link href={item.buttonUrl}>{content}</Link>
                  ) : (
                    content
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
