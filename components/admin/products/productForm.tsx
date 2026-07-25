"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

import { useCategories } from "@/hooks/useCategories";
import { useBrands } from "@/hooks/useBrands";
import type {
  ProductInput,
  ProductVariantInput,
  ProductImageInput,
} from "@/types/admin-product";

const GENDERS = ["MEN", "WOMEN", "UNISEX"] as const;

const emptyVariant: ProductVariantInput = {
  sku: "",
  size: "",
  price: 0,
  originalPrice: 0,
  stock: 0,
  isDefault: false,
};

const emptyImage: ProductImageInput = { image: "", sortOrder: 0, alt: "" };

interface ProductFormProps {
  initialValues?: ProductInput;
  isSaving: boolean;
  onSubmit: (values: ProductInput) => void;
}

const emptyForm: ProductInput = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  ingredients: "",
  benefits: "",
  gender: "UNISEX",
  brandId: "",
  categoryId: "",
  isFeatured: false,
  isBestSeller: false,
  isActive: true,
  variants: [{ ...emptyVariant, isDefault: true }],
  images: [{ ...emptyImage }],
};

export default function ProductForm({
  initialValues,
  isSaving,
  onSubmit,
}: ProductFormProps) {
  const router = useRouter();
  const { data: categories } = useCategories();
  const { data: brands } = useBrands();

  const [form, setForm] = useState<ProductInput>(initialValues ?? emptyForm);

  function set<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateVariant(
    index: number,
    field: keyof ProductVariantInput,
    value: unknown,
  ) {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === index ? { ...v, [field]: value } : v,
      ),
    }));
  }

  function addVariant() {
    setForm((prev) => ({
      ...prev,
      variants: [...prev.variants, { ...emptyVariant }],
    }));
  }

  function removeVariant(index: number) {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  }

  function updateImage(
    index: number,
    field: keyof ProductImageInput,
    value: unknown,
  ) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((img, i) =>
        i === index ? { ...img, [field]: value } : img,
      ),
    }));
  }

  function addImage() {
    setForm((prev) => ({
      ...prev,
      images: [
        ...prev.images,
        { ...emptyImage, sortOrder: prev.images.length },
      ],
    }));
  }

  function removeImage(index: number) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (form.variants.length === 0) {
      alert("At least one variant is required.");
      return;
    }

    if (!form.variants.some((v) => v.isDefault)) {
      alert("One variant must be marked as default.");
      return;
    }

    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Basic Info */}
      <section className="space-y-4">
        <h2 className="font-serif text-lg text-neutral-900">Basic Info</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Slug</label>
            <input
              required
              value={form.slug}
              onChange={(e) => set("slug", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Short Description
          </label>
          <input
            value={form.shortDescription}
            onChange={(e) => set("shortDescription", e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            rows={3}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Ingredients (comma-separated)
            </label>
            <input
              value={form.ingredients}
              onChange={(e) => set("ingredients", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Benefits (comma-separated)
            </label>
            <input
              value={form.benefits}
              onChange={(e) => set("benefits", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select
              value={form.gender}
              onChange={(e) =>
                set("gender", e.target.value as ProductInput["gender"])
              }
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Brand</label>
            <select
              required
              value={form.brandId}
              onChange={(e) => set("brandId", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="">Select...</option>
              {(brands ?? []).map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              required
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="">Select...</option>
              {(categories ?? []).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => set("isFeatured", e.target.checked)}
            />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isBestSeller}
              onChange={(e) => set("isBestSeller", e.target.checked)}
            />
            Best Seller
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => set("isActive", e.target.checked)}
            />
            Active
          </label>
        </div>
      </section>

      {/* Variants */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg text-neutral-900">Variants</h2>
          <button
            type="button"
            onClick={addVariant}
            className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900"
          >
            <Plus size={14} />
            Add Variant
          </button>
        </div>

        {form.variants.map((variant, i) => (
          <div
            key={i}
            className="grid grid-cols-7 gap-2 items-end border border-neutral-200 p-3 rounded"
          >
            <div className="col-span-2">
              <label className="block text-xs text-neutral-500 mb-1">SKU</label>
              <input
                required
                value={variant.sku}
                onChange={(e) => updateVariant(i, "sku", e.target.value)}
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1">
                Size
              </label>
              <input
                required
                value={variant.size}
                onChange={(e) => updateVariant(i, "size", e.target.value)}
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1">
                Price
              </label>
              <input
                type="number"
                required
                value={variant.price}
                onChange={(e) =>
                  updateVariant(i, "price", Number(e.target.value))
                }
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1">
                Original Price
              </label>
              <input
                type="number"
                required
                value={variant.originalPrice}
                onChange={(e) =>
                  updateVariant(i, "originalPrice", Number(e.target.value))
                }
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1">
                Stock
              </label>
              <input
                type="number"
                required
                value={variant.stock}
                onChange={(e) =>
                  updateVariant(i, "stock", Number(e.target.value))
                }
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs">
                <input
                  type="radio"
                  name="defaultVariant"
                  checked={variant.isDefault}
                  onChange={() =>
                    setForm((prev) => ({
                      ...prev,
                      variants: prev.variants.map((v, idx) => ({
                        ...v,
                        isDefault: idx === i,
                      })),
                    }))
                  }
                />
                Default
              </label>
              {form.variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  className="text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Images */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg text-neutral-900">Images</h2>
          <button
            type="button"
            onClick={addImage}
            className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900"
          >
            <Plus size={14} />
            Add Image
          </button>
        </div>

        {form.images.map((image, i) => (
          <div
            key={i}
            className="grid grid-cols-6 gap-2 items-end border border-neutral-200 p-3 rounded"
          >
            <div className="col-span-3">
              <label className="block text-xs text-neutral-500 mb-1">
                Image URL
              </label>
              <input
                required
                value={image.image}
                onChange={(e) => updateImage(i, "image", e.target.value)}
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs text-neutral-500 mb-1">
                Alt Text
              </label>
              <input
                value={image.alt}
                onChange={(e) => updateImage(i, "alt", e.target.value)}
                className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-xs text-neutral-500 mb-1">
                  Order
                </label>
                <input
                  type="number"
                  value={image.sortOrder}
                  onChange={(e) =>
                    updateImage(i, "sortOrder", Number(e.target.value))
                  }
                  className="w-full border border-neutral-300 px-2 py-1.5 text-sm"
                />
              </div>
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </section>

      <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 text-sm text-neutral-600"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-neutral-900 text-white px-6 py-2 text-sm font-medium disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Product"}
        </button>
      </div>
    </form>
  );
}
