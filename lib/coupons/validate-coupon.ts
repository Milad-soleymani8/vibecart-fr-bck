import type { Coupon } from "@/lib/generated/prisma/client";

import { CheckoutError } from "@/lib/errors";

export function validateCoupon(
  coupon: Coupon | null,
  { subtotal, usedByUser }: { subtotal: number; usedByUser: boolean },
): Coupon {
  if (!coupon) {
    throw new CheckoutError("Invalid coupon code.", 404);
  }

  if (!coupon.isActive) {
    throw new CheckoutError("This coupon is no longer active.", 400);
  }

  const now = new Date();

  if (coupon.startsAt && now < coupon.startsAt) {
    throw new CheckoutError("This coupon is not active yet.", 400);
  }

  if (coupon.expiresAt && now > coupon.expiresAt) {
    throw new CheckoutError("This coupon has expired.", 400);
  }

  if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
    throw new CheckoutError("This coupon has reached its usage limit.", 400);
  }

  if (coupon.onePerUser && usedByUser) {
    throw new CheckoutError("You have already used this coupon.", 400);
  }

  if (
    coupon.minimumOrderAmount !== null &&
    subtotal < coupon.minimumOrderAmount
  ) {
    throw new CheckoutError(
      `Minimum order amount for this coupon is $${coupon.minimumOrderAmount}.`,
      400,
    );
  }

  return coupon;
}
