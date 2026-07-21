import { apiFetch } from "./client";
import type { Order } from "@/types/order";

export function getOrders() {
  return apiFetch<Order[]>("/api/orders");
}

export function getOrderById(id: string) {
  return apiFetch<Order>(`/api/orders/${id}`);
}
