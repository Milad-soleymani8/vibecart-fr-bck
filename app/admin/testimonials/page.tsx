"use client";

import { useState } from "react";
import ContentTable from "@/components/admin/content/ContentTable";
import ContentFormModal from "@/components/admin/content/ContentFormModal";
import {
  useAllTestimonials,
  useCreateTestimonial,
  useUpdateTestimonial,
  useDeleteTestimonial,
} from "@/hooks/useTestimonials";
import type { Testimonial, TestimonialInput } from "@/types/testimonial";
import type {
  FieldConfig,
  ColumnConfig,
} from "@/components/admin/content/types";

const fields: FieldConfig<TestimonialInput>[] = [
  { key: "key", label: "Key (unique)", type: "text", required: true },
  { key: "name", label: "Name", type: "text", required: true },
  { key: "instagramId", label: "Instagram ID", type: "text" },
  { key: "image", label: "Image URL", type: "url" },
  { key: "rating", label: "Rating (1-5)", type: "number", required: true },
  { key: "comment", label: "Comment", type: "textarea", required: true },
  { key: "sortOrder", label: "Sort Order", type: "number" },
  { key: "isActive", label: "Active", type: "checkbox" },
];

const columns: ColumnConfig<Testimonial>[] = [
  { key: "name", label: "Name" },
  { key: "rating", label: "Rating" },
  {
    key: "comment",
    label: "Comment",
    render: (item) => (
      <span className="line-clamp-1 max-w-xs inline-block">{item.comment}</span>
    ),
  },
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

const emptyForm: TestimonialInput = {
  key: "",
  name: "",
  instagramId: "",
  image: "",
  rating: 5,
  comment: "",
  isActive: true,
  sortOrder: 0,
};

export default function AdminTestimonialsPage() {
  const { data: items, isPending } = useAllTestimonials();
  const createItem = useCreateTestimonial();
  const updateItem = useUpdateTestimonial();
  const deleteItem = useDeleteTestimonial();

  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [creating, setCreating] = useState(false);

  function handleSubmit(values: TestimonialInput) {
    if (editing) {
      updateItem.mutate(
        { id: editing.id, data: values },
        { onSuccess: () => setEditing(null) },
      );
    } else {
      createItem.mutate(values, { onSuccess: () => setCreating(false) });
    }
  }

  function handleDelete(item: Testimonial) {
    if (confirm(`Delete testimonial from "${item.name}"?`))
      deleteItem.mutate(item.id);
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <>
      <ContentTable
        title="Testimonials"
        items={items ?? []}
        columns={columns}
        onCreate={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {(creating || editing) && (
        <ContentFormModal
          title={editing ? "Edit Testimonial" : "New Testimonial"}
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
