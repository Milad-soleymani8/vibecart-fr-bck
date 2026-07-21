import { apiFetch } from "./client";
import type { CouponPreview } from "@/types/coupon";

export function validateCoupon(code: string) {
  return apiFetch<CouponPreview>("/api/coupons/validate", {
    method: "POST",
    body: { code },
  });
}
