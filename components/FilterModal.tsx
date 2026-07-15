"use client";

import { X } from "lucide-react";
import { useProductFilter } from "@/contexts/product-filter-context";

const CATEGORY_OPTIONS = [
  { label: "Bath & Body", value: "bath-body", count: 45 },
  { label: "Candles", value: "candles", count: 1 },
  { label: "Cosmetics", value: "cosmetics", count: 8 },
  { label: "Fragrance", value: "fragrance", count: 73 },
  { label: "Hair Care", value: "hair-care", count: 2 },
  { label: "Lip Care", value: "lip-care", count: 3 },
];

const PRODUCT_TYPE_OPTIONS = [
  { label: "Attar", value: "attar", count: 1 },
  { label: "Attar Set", value: "attar-set", count: 1 },
  { label: "Body Deo - 150ml", value: "body-deo-150ml", count: 4 },
  { label: "Body Lotion - 200ml", value: "body-lotion-200ml", count: 7 },
  { label: "Body Mist - 150ml", value: "body-mist-150ml", count: 4 },
  { label: "Candle Gift set", value: "candle-gift-set", count: 1 },
];

const AVAILABILITY_OPTIONS = [
  { label: "In stock", value: "in-stock", count: 148 },
  { label: "Out of stock", value: "out-of-stock", count: 9 },
];

function CheckboxRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 rounded border-border accent-neutral-900"
      />
      <span>
        {label} <span className="text-muted-foreground">({count})</span>
      </span>
    </label>
  );
}

function FilterColumn({
  title,
  onReset,
  children,
}: {
  title: string;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
        >
          Reset
        </button>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function FilterModal() {
  const {
    isFilterOpen,
    closeFilterModal,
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
    priceMin,
    priceMax,
  } = useProductFilter();

  if (!isFilterOpen) return null;

  const [low, high] = draftFilters.priceRange;
  const lowPercent = ((low - priceMin) / (priceMax - priceMin)) * 100;
  const highPercent = ((high - priceMin) / (priceMax - priceMin)) * 100;

  const handleLowChange = (value: number) => {
    setDraftPriceRange([Math.min(value, high), high]);
  };

  const handleHighChange = (value: number) => {
    setDraftPriceRange([low, Math.max(value, low)]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-sm sm:py-16"
      onClick={closeFilterModal}
    >
      <div
        className="w-full max-w-4xl rounded-lg bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
          <h2 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
            Filters
          </h2>
          <button
            type="button"
            onClick={closeFilterModal}
            aria-label="Close filters"
            className="text-foreground transition-opacity hover:opacity-70"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
          </button>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-8 px-5 pt-6 sm:grid-cols-2 sm:px-8 md:grid-cols-4">
          {/* Price */}
          <FilterColumn title="Price" onReset={resetPriceDraft}>
            <div className="relative mt-4 h-1 w-full">
              <div className="absolute h-1 w-full rounded-full bg-neutral-200" />
              <div
                className="absolute h-1 rounded-full bg-neutral-900"
                style={{
                  left: `${lowPercent}%`,
                  right: `${100 - highPercent}%`,
                }}
              />
              <input
                type="range"
                min={priceMin}
                max={priceMax}
                value={low}
                onChange={(e) => handleLowChange(Number(e.target.value))}
                className="pointer-events-none absolute inset-0 h-1 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-neutral-900 [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-neutral-900 [&::-moz-range-thumb]:bg-white"
              />
              <input
                type="range"
                min={priceMin}
                max={priceMax}
                value={high}
                onChange={(e) => handleHighChange(Number(e.target.value))}
                className="pointer-events-none absolute inset-0 h-1 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-neutral-900 [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-neutral-900 [&::-moz-range-thumb]:bg-white"
              />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Price: ${low} - ${high}
            </p>
          </FilterColumn>

          {/* Category */}
          <FilterColumn title="Category" onReset={resetCategoryDraft}>
            <div className="flex flex-col">
              {CATEGORY_OPTIONS.map((opt) => (
                <CheckboxRow
                  key={opt.value}
                  label={opt.label}
                  count={opt.count}
                  checked={draftFilters.categories.includes(opt.value)}
                  onChange={() => toggleDraftCategory(opt.value)}
                />
              ))}
            </div>
          </FilterColumn>

          {/* Product type */}
          <FilterColumn title="Product type" onReset={resetProductTypeDraft}>
            <div className="flex flex-col">
              {PRODUCT_TYPE_OPTIONS.map((opt) => (
                <CheckboxRow
                  key={opt.value}
                  label={opt.label}
                  count={opt.count}
                  checked={draftFilters.productTypes.includes(opt.value)}
                  onChange={() => toggleDraftProductType(opt.value)}
                />
              ))}
            </div>
          </FilterColumn>

          {/* Availability */}
          <FilterColumn title="Availability" onReset={resetAvailabilityDraft}>
            <div className="flex flex-col">
              {AVAILABILITY_OPTIONS.map((opt) => (
                <CheckboxRow
                  key={opt.value}
                  label={opt.label}
                  count={opt.count}
                  checked={draftFilters.availability.includes(opt.value)}
                  onChange={() => toggleDraftAvailability(opt.value)}
                />
              ))}
            </div>
          </FilterColumn>
        </div>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-between px-5 pb-6 sm:px-8 sm:pb-8">
          <button
            type="button"
            onClick={applyFilters}
            className="rounded-md bg-neutral-900 px-6 py-2.5 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-neutral-800"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-sm text-foreground underline-offset-2 hover:underline"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
