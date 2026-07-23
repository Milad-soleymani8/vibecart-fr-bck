"use client";

import { useState } from "react";
import ContentTable from "@/components/admin/content/ContentTable";
import ContentFormModal from "@/components/admin/content/ContentFormModal";
import {
  useAllCrazyDeals,
  useCreateCrazyDeal,
  useUpdateCrazyDeal,
  useDeleteCrazyDeal,
} from "@/hooks/useCrazyDeals";
import type { CrazyDeal, CrazyDealInput } from "@/types/crazy-deal";
import type {
  FieldConfig,
  ColumnConfig,
} from "@/components/admin/content/types";

const fields: FieldConfig<CrazyDealInput>[] = [
  { key: "key", label: "Key (unique)", type: "text", required: true },
  { key: "title", label: "Title", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "image", label: "Image URL", type: "url", required: true },
  { key: "discountText", label: "Discount Text (e.g. 20% OFF)", type: "text" },
  { key: "buttonText", label: "Button Text", type: "text" },
  { key: "buttonUrl", label: "Button URL", type: "text" },
  { key: "productId", label: "Product ID (optional)", type: "text" },
  { key: "sortOrder", label: "Sort Order", type: "number" },
  { key: "isActive", label: "Active", type: "checkbox" },
];

const columns: ColumnConfig<CrazyDeal>[] = [
  { key: "title", label: "Title" },
  { key: "key", label: "Key" },
  { key: "discountText", label: "Discount" },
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

const emptyForm: CrazyDealInput = {
  title: "",
  key: "",
  description: "",
  image: "",
  discountText: "",
  buttonText: "",
  buttonUrl: "",
  productId: "",
  isActive: true,
  sortOrder: 0,
};

export default function AdminCrazyDealsPage() {
  const { data: items, isPending } = useAllCrazyDeals();
  const createItem = useCreateCrazyDeal();
  const updateItem = useUpdateCrazyDeal();
  const deleteItem = useDeleteCrazyDeal();

  const [editing, setEditing] = useState<CrazyDeal | null>(null);
  const [creating, setCreating] = useState(false);

  function handleSubmit(values: CrazyDealInput) {
    const payload = { ...values, productId: values.productId || undefined };

    if (editing) {
      updateItem.mutate(
        { id: editing.id, data: payload },
        { onSuccess: () => setEditing(null) },
      );
    } else {
      createItem.mutate(payload, { onSuccess: () => setCreating(false) });
    }
  }

  function handleDelete(item: CrazyDeal) {
    if (confirm(`Delete "${item.title}"?`)) deleteItem.mutate(item.id);
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <>
      <ContentTable
        title="Crazy Deals"
        items={items ?? []}
        columns={columns}
        onCreate={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {(creating || editing) && (
        <ContentFormModal
          title={editing ? "Edit Crazy Deal" : "New Crazy Deal"}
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
