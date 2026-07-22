"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface DraftFilters {
  priceRange: [number, number];
  categories: string[];
  brands: string[];
  genders: string[];
  availability: string[];
}

interface ProductFilterContextValue {
  isFilterOpen: boolean;
  openFilterModal: () => void;
  closeFilterModal: () => void;

  draftFilters: DraftFilters;
  setDraftPriceRange: (range: [number, number]) => void;
  toggleDraftCategory: (slug: string) => void;
  toggleDraftBrand: (slug: string) => void;
  toggleDraftAvailability: (value: string) => void;
  toggleDraftGender: (value: string) => void;
  resetGenderDraft: () => void;
  resetPriceDraft: () => void;
  resetCategoryDraft: () => void;
  resetBrandDraft: () => void;
  resetAvailabilityDraft: () => void;

  applyFilters: () => void;
  clearAllFilters: () => void;

  activeFilterCount: number;
  priceMin: number;
  priceMax: number;
}

const PRICE_MIN = 0;
const PRICE_MAX = 2000;
const ProductFilterContext = createContext<ProductFilterContextValue | null>(
  null,
);

export function ProductFilterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const committedFilters: DraftFilters = useMemo(() => {
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    return {
      categories:
        searchParams.get("categories")?.split(",").filter(Boolean) ?? [],
      brands: searchParams.get("brands")?.split(",").filter(Boolean) ?? [],
      genders: searchParams.get("genders")?.split(",").filter(Boolean) ?? [],
      availability:
        searchParams.get("availability")?.split(",").filter(Boolean) ?? [],
      priceRange: [
        minPrice ? Number(minPrice) : PRICE_MIN,
        maxPrice ? Number(maxPrice) : PRICE_MAX,
      ],
    };
  }, [searchParams]);

  const [draftFilters, setDraftFilters] =
    useState<DraftFilters>(committedFilters);

  function openFilterModal() {
    setDraftFilters(committedFilters);
    setIsFilterOpen(true);
  }

  function closeFilterModal() {
    setIsFilterOpen(false);
  }

  function setDraftPriceRange(range: [number, number]) {
    setDraftFilters((prev) => ({ ...prev, priceRange: range }));
  }

  function toggleDraftCategory(slug: string) {
    setDraftFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(slug)
        ? prev.categories.filter((c) => c !== slug)
        : [...prev.categories, slug],
    }));
  }

  function toggleDraftBrand(slug: string) {
    setDraftFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(slug)
        ? prev.brands.filter((b) => b !== slug)
        : [...prev.brands, slug],
    }));
  }

  function toggleDraftAvailability(value: string) {
    setDraftFilters((prev) => ({
      ...prev,
      availability: prev.availability.includes(value)
        ? prev.availability.filter((a) => a !== value)
        : [...prev.availability, value],
    }));
  }

  function toggleDraftGender(value: string) {
    setDraftFilters((prev) => ({
      ...prev,
      genders: prev.genders.includes(value)
        ? prev.genders.filter((g) => g !== value)
        : [...prev.genders, value],
    }));
  }

  function resetGenderDraft() {
    setDraftFilters((prev) => ({ ...prev, genders: [] }));
  }

  function resetPriceDraft() {
    setDraftFilters((prev) => ({
      ...prev,
      priceRange: [PRICE_MIN, PRICE_MAX],
    }));
  }

  function resetCategoryDraft() {
    setDraftFilters((prev) => ({ ...prev, categories: [] }));
  }

  function resetBrandDraft() {
    setDraftFilters((prev) => ({ ...prev, brands: [] }));
  }

  function resetAvailabilityDraft() {
    setDraftFilters((prev) => ({ ...prev, availability: [] }));
  }

  function buildParamsFrom(filters: DraftFilters) {
    const next = new URLSearchParams(searchParams.toString());

    if (filters.categories.length > 0)
      next.set("categories", filters.categories.join(","));
    else next.delete("categories");

    if (filters.brands.length > 0) next.set("brands", filters.brands.join(","));
    else next.delete("brands");

    if (filters.availability.length > 0)
      next.set("availability", filters.availability.join(","));
    else next.delete("availability");

    if (filters.priceRange[0] > PRICE_MIN)
      next.set("minPrice", String(filters.priceRange[0]));
    else next.delete("minPrice");

    if (filters.priceRange[1] < PRICE_MAX)
      next.set("maxPrice", String(filters.priceRange[1]));
    else next.delete("maxPrice");

    if (filters.genders.length > 0)
      next.set("genders", filters.genders.join(","));
    else next.delete("genders");

    next.delete("page");

    return next;
  }

  function applyFilters() {
    router.push(`${pathname}?${buildParamsFrom(draftFilters).toString()}`);
    setIsFilterOpen(false);
  }

  function clearAllFilters() {
    const cleared: DraftFilters = {
      priceRange: [PRICE_MIN, PRICE_MAX],
      categories: [],
      brands: [],
      genders: [],
      availability: [],
    };

    setDraftFilters(cleared);
    router.push(`${pathname}?${buildParamsFrom(cleared).toString()}`);
    setIsFilterOpen(false);
  }

  const activeFilterCount =
    committedFilters.categories.length +
    committedFilters.brands.length +
    committedFilters.genders.length +
    committedFilters.availability.length +
    (committedFilters.priceRange[0] > PRICE_MIN ||
    committedFilters.priceRange[1] < PRICE_MAX
      ? 1
      : 0);

  return (
    <ProductFilterContext.Provider
      value={{
        isFilterOpen,
        openFilterModal,
        closeFilterModal,
        draftFilters,
        setDraftPriceRange,
        toggleDraftCategory,
        toggleDraftBrand,
        toggleDraftGender,
        resetGenderDraft,
        toggleDraftAvailability,
        resetPriceDraft,
        resetCategoryDraft,
        resetBrandDraft,
        resetAvailabilityDraft,
        applyFilters,
        clearAllFilters,
        activeFilterCount,
        priceMin: PRICE_MIN,
        priceMax: PRICE_MAX,
      }}
    >
      {children}
    </ProductFilterContext.Provider>
  );
}

export function useProductFilter() {
  const ctx = useContext(ProductFilterContext);

  if (!ctx) {
    throw new Error(
      "useProductFilter must be used within a ProductFilterProvider",
    );
  }

  return ctx;
}
