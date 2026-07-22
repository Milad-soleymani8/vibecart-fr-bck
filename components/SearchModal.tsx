"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSearch } from "@/contexts/search-context";
import { useProducts } from "@/hooks/useProducts";

const TRENDING_SEARCHES = [
  "Perfume",
  "Batch & Body",
  "Gifting",
  "Crazy deals",
  "Combos",
];

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export default function SearchModal() {
  const { isOpen, closeSearch, query, setQuery } = useSearch();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebouncedValue(query, 350);
  const hasQuery = debouncedQuery.trim().length > 0;

  const { data: searchResults, isLoading: isSearching } = useProducts({
    search: debouncedQuery,
    limit: 8,
  });

  const { data: recommended } = useProducts({ limit: 4 });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      clearTimeout(focusTimer);
    };
  }, [isOpen, closeSearch]);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    closeSearch();
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-sm sm:py-16"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl rounded-lg bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
          <h2 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
            Search
          </h2>
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="text-foreground transition-opacity hover:opacity-70"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
          </button>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="px-5 pt-5 sm:px-8 sm:pt-6">
          <label className="flex w-full items-center gap-2 rounded-md border border-border px-4 py-3">
            <Search
              className="h-4 w-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search ..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </label>
        </form>

        {hasQuery ? (
          /* Search results */
          <div className="px-5 pb-6 pt-6 sm:px-8 sm:pb-8">
            <p className="text-sm font-bold text-foreground">
              Results for &quot;{debouncedQuery}&quot;
            </p>

            {isSearching ? (
              <p className="mt-4 text-sm text-muted-foreground">Searching...</p>
            ) : !searchResults || searchResults.data.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                No products found.
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                {searchResults.data.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="relative overflow-hidden rounded-md bg-muted">
                      {product.displayDiscountPercent > 0 && (
                        <span className="absolute left-2 top-2 z-10 rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {product.displayDiscountPercent}% OFF
                        </span>
                      )}
                      {product.defaultImage && (
                        <img
                          src={product.defaultImage.image}
                          alt={product.defaultImage.alt ?? product.title}
                          className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs font-medium text-foreground sm:text-sm">
                      {product.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm">
                      <span className="font-semibold text-foreground">
                        $
                        {(
                          product.defaultVariant?.price ??
                          product.displayPrice ??
                          0
                        ).toFixed(2)}
                      </span>
                      {product.displayOriginalPrice ? (
                        <span className="text-muted-foreground line-through">
                          ${product.displayOriginalPrice.toFixed(2)}
                        </span>
                      ) : null}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Trending searches */}
            <div className="px-5 pt-6 sm:px-8">
              <p className="text-sm font-bold text-foreground">
                Trending searches
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-muted sm:text-sm"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended For You */}
            <div className="px-5 pb-6 pt-6 sm:px-8 sm:pb-8">
              <p className="text-sm font-bold text-foreground">
                Recommended For You
              </p>
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                {recommended?.data.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="relative overflow-hidden rounded-md bg-muted">
                      {product.displayDiscountPercent > 0 && (
                        <span className="absolute left-2 top-2 z-10 rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {product.displayDiscountPercent}% OFF
                        </span>
                      )}
                      {product.defaultImage && (
                        <img
                          src={product.defaultImage.image}
                          alt={product.defaultImage.alt ?? product.title}
                          className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs font-medium text-foreground sm:text-sm">
                      {product.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm">
                      <span className="font-semibold text-foreground">
                        $
                        {(
                          product.defaultVariant?.price ??
                          product.displayPrice ??
                          0
                        ).toFixed(2)}
                      </span>
                      {product.displayOriginalPrice ? (
                        <span className="text-muted-foreground line-through">
                          ${product.displayOriginalPrice.toFixed(2)}
                        </span>
                      ) : null}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
