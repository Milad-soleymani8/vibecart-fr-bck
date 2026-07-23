"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from "@/lib/api/coupons";
import type { CouponInput } from "@/types/coupon";

const KEY = ["coupons"] as const;

export function useCoupons() {
  return useQuery({ queryKey: KEY, queryFn: getCoupons });
}

export function useCreateCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CouponInput) => createCoupon(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Coupon created.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}

export function useUpdateCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CouponInput> }) =>
      updateCoupon(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Coupon updated.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}

export function useDeleteCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCoupon(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Coupon deleted.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}
