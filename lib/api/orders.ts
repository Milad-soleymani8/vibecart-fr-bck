import { apiFetch } from "./client";
import type { Order, OrderStatus } from "@/types/order";

export function getOrders() {
  return apiFetch<Order[]>("/api/orders");
}

export function getOrderById(id: string) {
  return apiFetch<Order>(`/api/orders/${id}`);
}

export function getAllOrders() {
  return apiFetch<Order[]>("/api/orders?all=true");
}

export function updateOrderStatus(id: string, status: OrderStatus) {
  return apiFetch<Order>(`/api/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
