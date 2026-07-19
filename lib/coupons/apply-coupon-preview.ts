import { prisma } from "@/lib/prisma";

import { getOrCreateCart } from "@/lib/cart/get-or-create-cart";
import {
  calculateSubtotal,
  calculateTotals,
} from "@/lib/checkout/calculate-totals";

import { AppError } from "@/lib/errors";

import { getCouponByCode } from "./get-coupon-by-code";
import { validateCoupon } from "./validate-coupon";
import { calculateDiscount } from "./calculate-discount";

export async function applyCouponPreview(userId: string, code: string) {
  const cart = await getOrCreateCart(prisma, { userId });

  if (cart.items.length === 0) {
    throw new AppError("Cart is empty.", 400);
  }

  const subtotal = calculateSubtotal(cart);

  const coupon = await getCouponByCode(prisma, code);

  const usedByUser =
    coupon !== null &&
    (await prisma.order.count({
      where: { userId, couponId: coupon.id },
    })) > 0;

  const validCoupon = validateCoupon(coupon, { subtotal, usedByUser });

  const discount = calculateDiscount(validCoupon, subtotal);

  return calculateTotals(subtotal, discount);
}
