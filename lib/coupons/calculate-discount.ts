import { CouponType, type Coupon } from "@/lib/generated/prisma/client";

export function calculateDiscount(coupon: Coupon, subtotal: number): number {
  const rawDiscount =
    coupon.type === CouponType.PERCENTAGE
      ? (subtotal * coupon.value) / 100
      : coupon.value;

  const cappedDiscount =
    coupon.maximumDiscount !== null
      ? Math.min(rawDiscount, coupon.maximumDiscount)
      : rawDiscount;

  return Math.min(cappedDiscount, subtotal);
}
