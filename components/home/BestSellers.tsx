"use client";

import { useBestSellers } from "@/hooks/useBestSellers";
import ProductCard from "@/components/products/ProductCard";

export default function BestSellers() {
  const { data, isPending } = useBestSellers(4);

  if (isPending) {
    return (
      <section className="py-16 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-64 mx-auto mb-6 bg-neutral-100 animate-pulse rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-[420px] bg-neutral-100 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!data?.data.length) return null;

  return (
    <section id="best-sellers" className="py-16 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl font-semibold uppercase tracking-[0.03em] lg:mb-4 lg:text-[26px]">
          BEST SELLERS
        </h2>

        <div className="relative">
          <div className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth overscroll-x-contain lg:grid lg:grid-cols-4 lg:overflow-visible">
            {data.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
