"use client";

import { X } from "lucide-react";
import { useProductFilter } from "@/contexts/product-filter-context";
import { useCategories } from "@/hooks/useCategories";
import { useBrands } from "@/hooks/useBrands";

const AVAILABILITY_OPTIONS = [
  { label: "In stock", value: "in-stock" },
  { label: "Out of stock", value: "out-of-stock" },
];
const GENDER_OPTIONS = [
  { label: "Men", value: "MEN" },
  { label: "Women", value: "WOMEN" },
  { label: "Unisex", value: "UNISEX" },
];

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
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
      <span>{label}</span>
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
    toggleDraftBrand,
    toggleDraftAvailability,
    resetPriceDraft,
    resetCategoryDraft,
    resetBrandDraft,
    resetAvailabilityDraft,
    applyFilters,
    clearAllFilters,
    toggleDraftGender,
    resetGenderDraft,
    priceMin,
    priceMax,
  } = useProductFilter();

  const { data: categories } = useCategories();
  const { data: brands } = useBrands();

  if (!isFilterOpen) return null;

  const [low, high] = draftFilters.priceRange;
  const lowPercent = ((low - priceMin) / (priceMax - priceMin)) * 100;
  const highPercent = ((high - priceMin) / (priceMax - priceMin)) * 100;

  const handleLowChange = (value: number) =>
    setDraftPriceRange([Math.min(value, high), high]);
  const handleHighChange = (value: number) =>
    setDraftPriceRange([low, Math.max(value, low)]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-sm sm:py-16"
      onClick={closeFilterModal}
    >
      <div
        className="w-full max-w-4xl rounded-lg bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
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

        <div className="grid grid-cols-1 gap-8 px-5 pt-6 sm:grid-cols-2 sm:px-8 md:grid-cols-5">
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

          <FilterColumn title="Category" onReset={resetCategoryDraft}>
            <div className="flex flex-col">
              {(categories ?? []).map((c) => (
                <CheckboxRow
                  key={c.id}
                  label={c.name}
                  checked={draftFilters.categories.includes(c.slug)}
                  onChange={() => toggleDraftCategory(c.slug)}
                />
              ))}
            </div>
          </FilterColumn>

          <FilterColumn title="Brand" onReset={resetBrandDraft}>
            <div className="flex flex-col">
              {(brands ?? []).map((b) => (
                <CheckboxRow
                  key={b.id}
                  label={b.name}
                  checked={draftFilters.brands.includes(b.slug)}
                  onChange={() => toggleDraftBrand(b.slug)}
                />
              ))}
            </div>
          </FilterColumn>
          <FilterColumn title="Gender" onReset={resetGenderDraft}>
            <div className="flex flex-col">
              {GENDER_OPTIONS.map((opt) => (
                <CheckboxRow
                  key={opt.value}
                  label={opt.label}
                  checked={draftFilters.genders.includes(opt.value)}
                  onChange={() => toggleDraftGender(opt.value)}
                />
              ))}
            </div>
          </FilterColumn>
          <FilterColumn title="Availability" onReset={resetAvailabilityDraft}>
            <div className="flex flex-col">
              {AVAILABILITY_OPTIONS.map((opt) => (
                <CheckboxRow
                  key={opt.value}
                  label={opt.label}
                  checked={draftFilters.availability.includes(opt.value)}
                  onChange={() => toggleDraftAvailability(opt.value)}
                />
              ))}
            </div>
          </FilterColumn>
        </div>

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
