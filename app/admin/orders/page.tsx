"use client";

import { useState } from "react";

import { useAdminOrders, useUpdateOrderStatus } from "@/hooks/useAdminOrders";

const STATUS_OPTIONS = [
  "PENDING",
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const STATUS_TABS = [
  { label: "All", value: undefined },
  ...STATUS_OPTIONS.map((s) => ({ label: s, value: s })),
];

export default function AdminOrdersPage() {
  const [statusFilter, setStatusFilter] = useState<string | undefined>(
    undefined,
  );
  const [page, setPage] = useState(1);

  const { data, isPending } = useAdminOrders(statusFilter, page);
  const updateStatus = useUpdateOrderStatus();

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">Orders</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.label}
            onClick={() => {
              setStatusFilter(tab.value);
              setPage(1);
            }}
            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
              statusFilter === tab.value
                ? "bg-neutral-900 text-white border-neutral-900"
                : "border-neutral-300 text-neutral-600 hover:border-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isPending && <p className="text-sm text-neutral-500">Loading...</p>}

      {!isPending && data && data.data.length === 0 && (
        <p className="text-sm text-neutral-500">No orders found.</p>
      )}

      {!isPending && data && data.data.length > 0 && (
        <>
          <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-left text-neutral-500">
                <tr>
                  <th className="px-4 py-2.5">Order #</th>
                  <th className="px-4 py-2.5">Customer</th>
                  <th className="px-4 py-2.5">Items</th>
                  <th className="px-4 py-2.5">Total</th>
                  <th className="px-4 py-2.5">Payment</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((order) => (
                  <tr key={order.id} className="border-t border-neutral-100">
                    <td className="px-4 py-2.5">{order.orderNumber}</td>
                    <td className="px-4 py-2.5">
                      {order.user.firstName} {order.user.lastName}
                      <div className="text-xs text-neutral-400">
                        {order.user.email}
                      </div>
                    </td>
                    <td className="px-4 py-2.5">{order.items.length}</td>
                    <td className="px-4 py-2.5">${order.total.toFixed(2)}</td>
                    <td className="px-4 py-2.5">{order.paymentMethod}</td>
                    <td className="px-4 py-2.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus.mutate({
                            id: order.id,
                            status: e.target.value,
                          })
                        }
                        disabled={updateStatus.isPending}
                        className="border border-neutral-300 rounded px-2 py-1 text-xs"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-sm text-neutral-500">
              Page {data.pagination.page} of {data.pagination.totalPages}
            </span>
            <button
              onClick={() =>
                setPage((p) => Math.min(p + 1, data.pagination.totalPages))
              }
              disabled={page >= data.pagination.totalPages}
              className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
