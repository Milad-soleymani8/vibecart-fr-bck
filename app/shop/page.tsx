"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";

import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/products/ProductCard";
import {
  ProductFilterProvider,
  useProductFilter,
} from "@/contexts/product-filter-context";
import FilterModal from "@/components/shop/FilterModal";
import type { ProductListParams } from "@/types/product";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopToolbar({
  sort,
  onSortChange,
}: {
  sort: string;
  onSortChange: (sort: string) => void;
}) {
  const { openFilterModal, activeFilterCount } = useProductFilter();

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <button
        onClick={openFilterModal}
        className="flex items-center gap-2 border border-neutral-300 px-4 py-2 text-sm hover:bg-black hover:text-white cursor-pointer transition-colors"
      >
        <SlidersHorizontal size={16} />
        Filters
        {activeFilterCount > 0 && (
          <span className="bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </button>
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="border border-neutral-300 text-sm px-3 py-2 focus:outline-none"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();

  const categories = searchParams.get("categories")?.split(",").filter(Boolean);
  const brands = searchParams.get("brands")?.split(",").filter(Boolean);

  const availability = searchParams.get(
    "availability",
  ) as ProductListParams["availability"];
  const minPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;
  const maxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;
  const sort =
    (searchParams.get("sort") as ProductListParams["sort"]) ?? "newest";
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const genders = searchParams.get("genders")?.split(",").filter(Boolean);

  const { data, isPending, isError } = useProducts({
    categories,
    brands,
    genders,
    availability,
    minPrice,
    maxPrice,
    sort,
    page,
    limit: 12,
  });
  function handleSortChange(newSort: string) {
    const next = new URLSearchParams(searchParams.toString());
    next.set("sort", newSort);
    window.history.pushState(null, "", `?${next.toString()}`);
    window.location.reload();
  }

  return (
    <div className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-row items-center gap-4">
          <h1 className="font-serif text-2xl sm:text-3xl text-neutral-900 uppercase tracking-wide">
            Shop
          </h1>
          <p className="text-sm text-neutral-500">
            {data?.pagination?.total ?? 0} products
          </p>
        </div>

        <div className="mt-8">
          <ShopToolbar sort={sort} onSortChange={handleSortChange} />

          {isPending && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[380px] bg-neutral-100 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          )}

          {isError && (
            <p className="mt-8 text-sm text-red-600">
              Something went wrong loading products.
            </p>
          )}

          {!isPending && !isError && data?.data.length === 0 && (
            <p className="mt-8 text-sm text-neutral-500">
              No products match these filters.
            </p>
          )}

          {!isPending && !isError && data && data.data.length > 0 && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-5">
              {data.data.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      <FilterModal />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ProductFilterProvider>
        <ShopContent />
      </ProductFilterProvider>
    </Suspense>
  );
}
