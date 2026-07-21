"use client";

import { useQuery } from "@tanstack/react-query";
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
