"use client";

import { useState } from "react";
import ContentTable from "@/components/admin/content/ContentTable";
import ContentFormModal from "@/components/admin/content/ContentFormModal";
import {
  useCoupons,
  useCreateCoupon,
  useUpdateCoupon,
  useDeleteCoupon,
} from "@/hooks/useCoupons";
import type { Coupon, CouponInput } from "@/types/coupon";
import type {
  FieldConfig,
  ColumnConfig,
} from "@/components/admin/content/types";

import { cleanPayload } from "@/lib/utils/clean-payload";

const fields: FieldConfig<CouponInput>[] = [
  { key: "code", label: "Code", type: "text", required: true },
  {
    key: "type",
    label: "Type",
    type: "select",
    required: true,
    options: [
      { label: "Percentage", value: "PERCENTAGE" },
      { label: "Fixed Amount", value: "FIXED" },
    ],
  },
  { key: "value", label: "Value", type: "number", required: true },
  { key: "minimumOrderAmount", label: "Minimum Order Amount", type: "number" },
  { key: "maximumDiscount", label: "Maximum Discount", type: "number" },
  { key: "usageLimit", label: "Usage Limit", type: "number" },
  { key: "onePerUser", label: "One Per User", type: "checkbox" },
  { key: "startsAt", label: "Starts At", type: "date" },
  { key: "expiresAt", label: "Expires At", type: "date" },
  { key: "isActive", label: "Active", type: "checkbox" },
];

const columns: ColumnConfig<Coupon>[] = [
  { key: "code", label: "Code" },
  { key: "type", label: "Type" },
  {
    key: "value",
    label: "Value",
    render: (item) =>
      item.type === "PERCENTAGE" ? `${item.value}%` : `$${item.value}`,
  },
  { key: "usedCount", label: "Used" },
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
];

const emptyForm: CouponInput = {
  code: "",
  type: "PERCENTAGE",
  value: 0,
  minimumOrderAmount: null,
  maximumDiscount: null,
  usageLimit: null,
  onePerUser: false,
  startsAt: null,
  expiresAt: null,
  isActive: true,
};

export default function AdminCouponsPage() {
  const { data: items, isPending } = useCoupons();
  const createItem = useCreateCoupon();
  const updateItem = useUpdateCoupon();
  const deleteItem = useDeleteCoupon();

  const [editing, setEditing] = useState<Coupon | null>(null);
  const [creating, setCreating] = useState(false);

  function handleSubmit(values: CouponInput) {
    const payload = cleanPayload(values);

    if (editing) {
      updateItem.mutate(
        { id: editing.id, data: payload },
        { onSuccess: () => setEditing(null) },
      );
    } else {
      createItem.mutate(payload, { onSuccess: () => setCreating(false) });
    }
  }
  function handleDelete(item: Coupon) {
    if (confirm(`Delete coupon "${item.code}"?`)) deleteItem.mutate(item.id);
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <>
      <ContentTable
        title="Coupons"
        items={items ?? []}
        columns={columns}
        onCreate={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      {(creating || editing) && (
        <ContentFormModal
          title={editing ? "Edit Coupon" : "New Coupon"}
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
