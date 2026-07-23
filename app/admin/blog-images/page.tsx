"use client";

import { useState } from "react";
import ContentTable from "@/components/admin/content/ContentTable";
import ContentFormModal from "@/components/admin/content/ContentFormModal";
import {
  useAllBlogImages,
  useCreateBlogImage,
  useUpdateBlogImage,
  useDeleteBlogImage,
} from "@/hooks/useBlogImages";
import type { BlogImage, BlogImageInput } from "@/types/blog-image";
import type {
  FieldConfig,
  ColumnConfig,
} from "@/components/admin/content/types";

const fields: FieldConfig<BlogImageInput>[] = [
  { key: "key", label: "Key (unique)", type: "text", required: true },
  { key: "image", label: "Image URL", type: "url", required: true },
  { key: "alt", label: "Alt Text", type: "text" },
  { key: "link", label: "Link URL", type: "text" },
  { key: "sortOrder", label: "Sort Order", type: "number" },
  { key: "isActive", label: "Active", type: "checkbox" },
];

const columns: ColumnConfig<BlogImage>[] = [
  {
    key: "image",
    label: "Preview",
    render: (item) => (
      <img
        src={item.image}
        alt={item.alt ?? ""}
        className="w-16 h-10 object-cover rounded"
      />
    ),
  },
  { key: "key", label: "Key" },
  { key: "link", label: "Link" },
  {
    key: "isActive",
    label: "Status",
    render: (item) => (
      <span
        className={`px-2 py-0.5 text-xs rounded ${
          item.isActive
            ? "bg-emerald-100 text-emerald-700"
            : "bg-neutral-100 text-neutral-500"
        }`}
      >
        {item.isActive ? "Active" : "Inactive"}
      </span>
    ),
  },
  { key: "sortOrder", label: "Order" },
];

const emptyForm: BlogImageInput = {
  key: "",
  image: "",
  alt: "",
  link: "",
  isActive: true,
  sortOrder: 0,
};

export default function AdminBlogImagesPage() {
  const { data: items, isPending } = useAllBlogImages();
  const createItem = useCreateBlogImage();
  const updateItem = useUpdateBlogImage();
  const deleteItem = useDeleteBlogImage();

  const [editing, setEditing] = useState<BlogImage | null>(null);
  const [creating, setCreating] = useState(false);

  function handleSubmit(values: BlogImageInput) {
    if (editing) {
      updateItem.mutate(
        { id: editing.id, data: values },
        { onSuccess: () => setEditing(null) },
      );
    } else {
      createItem.mutate(values, { onSuccess: () => setCreating(false) });
    }
  }

  function handleDelete(item: BlogImage) {
    if (confirm(`Delete this blog image?`)) deleteItem.mutate(item.id);
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <>
      <ContentTable
        title="Blog Images"
        items={items ?? []}
        columns={columns}
        onCreate={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {(creating || editing) && (
        <ContentFormModal
          title={editing ? "Edit Blog Image" : "New Blog Image"}
          fields={fields}
          initialValues={editing ?? emptyForm}
          isSaving={createItem.isPending || updateItem.isPending}
          onSubmit={handleSubmit}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
        />
      )}
    </>
  );
}
