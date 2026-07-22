"use client";
import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";

const LuxuryCategories = () => {
  const { data: categories, isPending } = useCategories();
  const featured = categories?.filter((c) => c.isFeatured && c.isActive) ?? [];

  if (isPending) {
    return (
      <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
        <div className="h-8 w-64 mx-auto mb-10 bg-neutral-100 animate-pulse rounded" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 max-w-7xl mx-auto">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-neutral-100 animate-pulse rounded-sm"
            />
          ))}
        </div>
      </section>
    );
  }

  if (featured.length === 0) return null;

  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
      <h2 className="text-center font-serif font-bold text-2xl lg:text-[26px] tracking-tight text-neutral-900 mb-10">
        LUXURY CATEGORIES
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 lg:gap-x-6 max-w-7xl mx-auto justify-items-center">
        {featured.map((category) => (
          <Link
            key={category.id}
            href={`/shop?category=${category.slug}`}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="aspect-square overflow-hidden rounded-sm bg-neutral-100 w-full">
              <img
                src={category.image ?? ""}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-serif text-sm sm:text-base tracking-wide text-neutral-900">
              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default LuxuryCategories;
