"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getAllOrders, updateOrderStatus } from "@/lib/api/admin-orders";

export function useAdminOrders(status: string | undefined, page: number) {
  return useQuery({
    queryKey: ["admin", "orders", status ?? "all", page],
    queryFn: () => getAllOrders(status, page, 20),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
      toast.success("Order status updated.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}
