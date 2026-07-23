import { apiFetch } from "./client";
import type { AdminOrder, AdminOrderListResponse } from "@/types/admin-order";

export function getAllOrders(status?: string, page = 1, limit = 20) {
  const searchParams = new URLSearchParams();
  if (status) searchParams.set("status", status);
  searchParams.set("page", String(page));
  searchParams.set("limit", String(limit));

  return apiFetch<AdminOrderListResponse>(
    `/api/admin/orders?${searchParams.toString()}`,
  );
}

export function updateOrderStatus(id: string, status: string) {
  return apiFetch<AdminOrder>(`/api/orders/${id}`, {
    method: "PATCH",
    body: { status },
  });
}
