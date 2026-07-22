"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

import {
  useAllHeroBanners,
  useCreateHeroBanner,
  useUpdateHeroBanner,
  useDeleteHeroBanner,
} from "@/hooks/useHeroBanners";
import type { HeroBanner, HeroBannerInput } from "@/types/hero-banner";

const emptyForm: HeroBannerInput = {
  key: "",
  title: "",
  subtitle: "",
  desktopImage: "",
  mobileImage: "",
  buttonText: "",
  buttonUrl: "",
  isActive: true,
  sortOrder: 0,
};

function HeroBannerFormModal({
  banner,
  onClose,
}: {
  banner: HeroBanner | null;
  onClose: () => void;
}) {
  const [form, setForm] = useState<HeroBannerInput>(
    banner
      ? {
          key: banner.key,
          title: banner.title ?? "",
          subtitle: banner.subtitle ?? "",
          desktopImage: banner.desktopImage,
          mobileImage: banner.mobileImage,
          buttonText: banner.buttonText ?? "",
          buttonUrl: banner.buttonUrl ?? "",
          isActive: banner.isActive,
          sortOrder: banner.sortOrder,
        }
      : emptyForm,
  );

  const createBanner = useCreateHeroBanner();
  const updateBanner = useUpdateHeroBanner();

  const isSaving = createBanner.isPending || updateBanner.isPending;

  function handleChange<K extends keyof HeroBannerInput>(
    key: K,
    value: HeroBannerInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      ...form,
      buttonText: form.buttonText || undefined,
      buttonUrl: form.buttonUrl || undefined,
      subtitle: form.subtitle || undefined,
    };

    if (banner) {
      updateBanner.mutate(
        { id: banner.id, data: payload },
        { onSuccess: onClose },
      );
    } else {
      createBanner.mutate(payload, { onSuccess: onClose });
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-lg bg-white p-6 space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <h2 className="font-serif text-lg text-neutral-900">
          {banner ? "Edit Banner" : "New Banner"}
        </h2>

        <div>
          <label className="block text-sm font-medium mb-1">Key (unique)</label>
          <input
            required
            value={form.key}
            onChange={(e) => handleChange("key", e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            value={form.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Desktop Image URL
          </label>
          <input
            required
            value={form.desktopImage}
            onChange={(e) => handleChange("desktopImage", e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Mobile Image URL
          </label>
          <input
            required
            value={form.mobileImage}
            onChange={(e) => handleChange("mobileImage", e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">
              Button Text
            </label>
            <input
              value={form.buttonText}
              onChange={(e) => handleChange("buttonText", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Button URL</label>
            <input
              value={form.buttonUrl}
              onChange={(e) => handleChange("buttonUrl", e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Sort Order</label>
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) =>
                handleChange("sortOrder", Number(e.target.value))
              }
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 pt-6">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => handleChange("isActive", e.target.checked)}
            />
            <label className="text-sm">Active</label>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-neutral-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-neutral-900 text-white px-5 py-2 text-sm font-medium disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AdminHeroBannersPage() {
  const { data: banners, isPending } = useAllHeroBanners();
  const deleteBanner = useDeleteHeroBanner();

  const [editing, setEditing] = useState<HeroBanner | null>(null);
  const [creating, setCreating] = useState(false);

  function handleDelete(id: string) {
    if (confirm("Delete this banner?")) {
      deleteBanner.mutate(id);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl text-neutral-900">Hero Banners</h1>
        <button
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 rounded-md bg-neutral-900 text-white px-4 py-2 text-sm font-medium"
        >
          <Plus size={16} />
          New Banner
        </button>
      </div>

      {isPending && <p className="text-sm text-neutral-500">Loading...</p>}

      {!isPending && banners && (
        <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left text-neutral-500">
              <tr>
                <th className="px-4 py-2.5">Preview</th>
                <th className="px-4 py-2.5">Key</th>
                <th className="px-4 py-2.5">Title</th>
                <th className="px-4 py-2.5">Active</th>
                <th className="px-4 py-2.5">Order</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {banners.map((banner) => (
                <tr key={banner.id} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5">
                    <img
                      src={banner.desktopImage}
                      alt=""
                      className="w-16 h-10 object-cover rounded"
                    />
                  </td>
                  <td className="px-4 py-2.5">{banner.key}</td>
                  <td className="px-4 py-2.5">{banner.title ?? "—"}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        banner.isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {banner.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">{banner.sortOrder}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setEditing(banner)}
                        className="text-neutral-500 hover:text-neutral-900"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(banner.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(creating || editing) && (
        <HeroBannerFormModal
          banner={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
