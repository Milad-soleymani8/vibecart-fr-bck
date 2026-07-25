import { apiFetch } from "./client";
import type { Coupon, CouponInput } from "@/types/coupon";
import type { CouponPreview } from "@/types/coupon";

export function getCoupons() {
  return apiFetch<Coupon[]>("/api/coupons");
}

export function createCoupon(data: CouponInput) {
  return apiFetch<Coupon>("/api/coupons", { method: "POST", body: data });
}

export function updateCoupon(id: string, data: Partial<CouponInput>) {
  return apiFetch<Coupon>(`/api/coupons/${id}`, {
    method: "PATCH",
    body: data,
  });
}

export function deleteCoupon(id: string) {
  return apiFetch<Coupon>(`/api/coupons/${id}`, { method: "DELETE" });
}

export function validateCoupon(code: string) {
  return apiFetch<CouponPreview>("/api/coupons/validate", {
    method: "POST",
    body: { code },
  });
}
