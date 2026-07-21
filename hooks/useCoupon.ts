"use client";

import { useMutation } from "@tanstack/react-query";
import { validateCoupon } from "@/lib/api/coupons";

export function useApplyCoupon() {
  return useMutation({
    mutationFn: (code: string) => validateCoupon(code),
  });
}
