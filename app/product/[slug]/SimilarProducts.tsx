"use client";

import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/products/ProductCard";

type SimilarProductsProps = {
  categoryId: string;
  excludeId: string;
};

export default function SimilarProducts({
  categoryId,
  excludeId,
}: SimilarProductsProps) {
  const { data, isPending } = useProducts({ categoryId, excludeId, limit: 4 });

  if (isPending) return null;
  if (!data?.data.length) return null;

  return (
    <section className="py-16 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl font-semibold uppercase tracking-[0.03em] lg:mb-4 lg:text-[26px]">
          YOU MAY ALSO LIKE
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
