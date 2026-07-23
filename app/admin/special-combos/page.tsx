"use client";

import { useState } from "react";
import ContentTable from "@/components/admin/content/ContentTable";
import ContentFormModal from "@/components/admin/content/ContentFormModal";
import {
  useAllSpecialCombos,
  useCreateSpecialCombo,
  useUpdateSpecialCombo,
  useDeleteSpecialCombo,
} from "@/hooks/useSpecialCombos";
import type { SpecialCombo, SpecialComboInput } from "@/types/special-combo";
import type {
  FieldConfig,
  ColumnConfig,
} from "@/components/admin/content/types";

const fields: FieldConfig<SpecialComboInput>[] = [
  { key: "key", label: "Key (unique)", type: "text", required: true },
  { key: "title", label: "Title", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "image", label: "Image URL", type: "url", required: true },
  { key: "buttonText", label: "Button Text", type: "text" },
  { key: "buttonUrl", label: "Button URL", type: "text" },
  { key: "sortOrder", label: "Sort Order", type: "number" },
  { key: "isActive", label: "Active", type: "checkbox" },
];

const columns: ColumnConfig<SpecialCombo>[] = [
  { key: "title", label: "Title" },
  { key: "key", label: "Key" },
  {
    key: "isActive",
    label: "Status",
    render: (item) => (
      <span
        className={`px-2 py-0.5 text-xs rounded ${item.isActive ? "bg-emerald-100 text-emerald-700" : "bg-neutral-100 text-neutral-500"}`}
      >
        {item.isActive ? "Active" : "Inactive"}
      </span>
    ),
  },
  { key: "sortOrder", label: "Order" },
];

const emptyForm: SpecialComboInput = {
  key: "",
  title: "",
  description: "",
  image: "",
  buttonText: "",
  buttonUrl: "",
  isActive: true,
  sortOrder: 0,
};

export default function AdminSpecialCombosPage() {
  const { data: items, isPending } = useAllSpecialCombos();
  const createItem = useCreateSpecialCombo();
  const updateItem = useUpdateSpecialCombo();
  const deleteItem = useDeleteSpecialCombo();

  const [editing, setEditing] = useState<SpecialCombo | null>(null);
  const [creating, setCreating] = useState(false);

  function handleSubmit(values: SpecialComboInput) {
    if (editing) {
      updateItem.mutate(
        { id: editing.id, data: values },
        { onSuccess: () => setEditing(null) },
      );
    } else {
      createItem.mutate(values, { onSuccess: () => setCreating(false) });
    }
  }

  function handleDelete(item: SpecialCombo) {
    if (confirm(`Delete "${item.title}"?`)) deleteItem.mutate(item.id);
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <>
      <ContentTable
        title="Special Combos"
        items={items ?? []}
        columns={columns}
        onCreate={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {(creating || editing) && (
        <ContentFormModal
          title={editing ? "Edit Special Combo" : "New Special Combo"}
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
