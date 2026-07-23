"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getAllOrders, updateOrderStatus } from "@/lib/api/orders";
import type { OrderStatus } from "@/types/order";
import { getOrders, getOrderById } from "@/lib/api/orders";

export const orderKeys = {
  all: ["orders"] as const,
  detail: (id: string) => [...orderKeys.all, "detail", id] as const,
};

export function useOrders() {
  return useQuery({
    queryKey: orderKeys.all,
    queryFn: getOrders,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => getOrderById(id),
    enabled: !!id,
  });
}

export function useAllOrders() {
  return useQuery({ queryKey: ["orders", "all"], queryFn: getAllOrders });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Order status updated.");
    },
    onError: (e) =>
      toast.error(e instanceof Error ? e.message : "Failed to update order."),
  });
}
