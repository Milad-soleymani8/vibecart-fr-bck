"use client";
import { useCategories } from "@/hooks/useCategories";
import { useBrands } from "@/hooks/useBrands";

const GENDERS = [
  { value: "MEN", label: "Men" },
  { value: "WOMEN", label: "Women" },
  { value: "UNISEX", label: "Unisex" },
];

interface ShopFiltersProps {
  category?: string;
  brand?: string;
  gender?: string;
  minPrice?: number;
  maxPrice?: number;
  onChange: (updates: Record<string, string | number | undefined>) => void;
}

export default function ShopFilters({
  category,
  brand,
  gender,
  minPrice,
  maxPrice,
  onChange,
}: ShopFiltersProps) {
  const { data: categories } = useCategories();
  const { data: brands } = useBrands();

  function toggle(key: string, value: string, current?: string) {
    onChange({ [key]: current === value ? undefined : value });
  }
  console.log("brand", brand);
  return (
    <aside className="space-y-8">
      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-neutral-900">
          Category
        </h3>
        <div className="mt-3 space-y-2">
          {(categories ?? []).map((c) => (
            <button
              key={c.id}
              onClick={() => toggle("category", c.slug, category)}
              className={`block text-sm transition-colors ${
                category === c.slug
                  ? "font-semibold text-neutral-900"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-neutral-900">
          Brand
        </h3>
        <div className="mt-3 space-y-2">
          {(brands ?? []).map((b) => (
            <button
              key={b.id}
              onClick={() => toggle("brand", b.slug, brand)}
              className={`block text-sm transition-colors ${
                brand === b.slug
                  ? "font-semibold text-neutral-900"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-neutral-900">
          Gender
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              onClick={() => toggle("gender", g.value, gender)}
              className={`px-3 py-1.5 text-xs border rounded-full transition-colors ${
                gender === g.value
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 text-neutral-700 hover:border-black"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-neutral-900">
          Price
        </h3>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const min = (
              form.elements.namedItem("minPrice") as HTMLInputElement
            ).value;
            const max = (
              form.elements.namedItem("maxPrice") as HTMLInputElement
            ).value;

            onChange({
              minPrice: min ? Number(min) : undefined,
              maxPrice: max ? Number(max) : undefined,
            });
          }}
        >
          <input
            name="minPrice"
            type="number"
            min={0}
            defaultValue={minPrice ?? ""}
            placeholder="Min"
            className="w-full border border-neutral-300 px-2 py-1.5 text-sm focus:outline-none"
          />
          <span className="text-neutral-400">-</span>
          <input
            name="maxPrice"
            type="number"
            min={0}
            defaultValue={maxPrice ?? ""}
            placeholder="Max"
            className="w-full border border-neutral-300 px-2 py-1.5 text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 border border-black px-3 py-1.5 text-xs font-medium hover:bg-black hover:text-white transition-colors"
          >
            Go
          </button>
        </form>
      </div>

      {(category || brand || gender || minPrice || maxPrice) && (
        <button
          onClick={() =>
            onChange({
              category: undefined,
              brand: undefined,
              gender: undefined,
              minPrice: undefined,
              maxPrice: undefined,
            })
          }
          className="text-xs text-red-600 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </aside>
  );
}
