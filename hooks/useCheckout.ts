"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkout } from "@/lib/api/checkout";
import { cartKeys } from "@/hooks/useCart";
import type { CheckoutPayload } from "@/types/checkout";

export function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CheckoutPayload) => checkout(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
  });
}
