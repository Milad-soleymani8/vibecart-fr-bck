"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export interface FilterState {
  priceRange: [number, number];
  categories: string[];
  productTypes: string[];
  availability: string[];
}

const PRICE_MIN = 0;
const PRICE_MAX = 2249;

const DEFAULT_FILTERS: FilterState = {
  priceRange: [PRICE_MIN, PRICE_MAX],
  categories: [],
  productTypes: [],
  availability: [],
};

interface ProductFilterContextValue {
  isFilterOpen: boolean;
  openFilterModal: () => void;
  closeFilterModal: () => void;

  appliedFilters: FilterState;

  draftFilters: FilterState;
  setDraftPriceRange: (range: [number, number]) => void;
  toggleDraftCategory: (value: string) => void;
  toggleDraftProductType: (value: string) => void;
  toggleDraftAvailability: (value: string) => void;

  resetPriceDraft: () => void;
  resetCategoryDraft: () => void;
  resetProductTypeDraft: () => void;
  resetAvailabilityDraft: () => void;

  applyFilters: () => void;
  clearAllFilters: () => void;

  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;

  priceMin: number;
  priceMax: number;
}

const ProductFilterContext = createContext<
  ProductFilterContextValue | undefined
>(undefined);

export function ProductFilterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [draftFilters, setDraftFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const openFilterModal = useCallback(() => {
    setDraftFilters(appliedFilters);
    setIsFilterOpen(true);
  }, [appliedFilters]);

  const closeFilterModal = useCallback(() => setIsFilterOpen(false), []);

  const setDraftPriceRange = useCallback((range: [number, number]) => {
    setDraftFilters((prev) => ({ ...prev, priceRange: range }));
  }, []);

  const toggleDraftCategory = useCallback((value: string) => {
    setDraftFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(value)
        ? prev.categories.filter((c) => c !== value)
        : [...prev.categories, value],
    }));
  }, []);

  const toggleDraftProductType = useCallback((value: string) => {
    setDraftFilters((prev) => ({
      ...prev,
      productTypes: prev.productTypes.includes(value)
        ? prev.productTypes.filter((t) => t !== value)
        : [...prev.productTypes, value],
    }));
  }, []);

  const toggleDraftAvailability = useCallback((value: string) => {
    setDraftFilters((prev) => ({
      ...prev,
      availability: prev.availability.includes(value)
        ? prev.availability.filter((a) => a !== value)
        : [...prev.availability, value],
    }));
  }, []);

  const resetPriceDraft = useCallback(() => {
    setDraftFilters((prev) => ({
      ...prev,
      priceRange: [PRICE_MIN, PRICE_MAX],
    }));
  }, []);

  const resetCategoryDraft = useCallback(() => {
    setDraftFilters((prev) => ({ ...prev, categories: [] }));
  }, []);

  const resetProductTypeDraft = useCallback(() => {
    setDraftFilters((prev) => ({ ...prev, productTypes: [] }));
  }, []);

  const resetAvailabilityDraft = useCallback(() => {
    setDraftFilters((prev) => ({ ...prev, availability: [] }));
  }, []);

  const applyFilters = useCallback(() => {
    setAppliedFilters(draftFilters);
    setIsFilterOpen(false);
  }, [draftFilters]);

  const clearAllFilters = useCallback(() => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
  }, []);

  const value: ProductFilterContextValue = {
    isFilterOpen,
    openFilterModal,
    closeFilterModal,
    appliedFilters,
    draftFilters,
    setDraftPriceRange,
    toggleDraftCategory,
    toggleDraftProductType,
    toggleDraftAvailability,
    resetPriceDraft,
    resetCategoryDraft,
    resetProductTypeDraft,
    resetAvailabilityDraft,
    applyFilters,
    clearAllFilters,
    sortOption,
    setSortOption,
    priceMin: PRICE_MIN,
    priceMax: PRICE_MAX,
  };

  return (
    <ProductFilterContext.Provider value={value}>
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
