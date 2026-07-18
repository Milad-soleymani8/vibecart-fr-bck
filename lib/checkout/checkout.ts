import { OrderStatus } from "@/lib/generated/prisma/client";

import { prisma } from "@/lib/prisma";

import { getOrCreateCart } from "@/lib/cart/get-or-create-cart";
import { clearCart } from "@/lib/cart/clear-cart";

import { createOrder } from "@/lib/orders/create-order";

import { getCouponByCode } from "@/lib/coupons/get-coupon-by-code";
import { validateCoupon } from "@/lib/coupons/validate-coupon";
import { calculateDiscount } from "@/lib/coupons/calculate-discount";

import type { CheckoutInput } from "@/lib/validations/checkout";
import type { CreateOrderInput } from "@/lib/validations/order";

import { calculateSubtotal, calculateTotals } from "./calculate-totals";
import { validateCart } from "./validate-cart";

export async function checkout(userId: string, data: CheckoutInput) {
  return prisma.$transaction(async (tx) => {
    const cart = await getOrCreateCart(tx, { userId });

    validateCart(cart);

    const subtotal = calculateSubtotal(cart);

    let discount = 0;
    let couponId: string | undefined;

    if (data.couponCode) {
      const coupon = await getCouponByCode(tx, data.couponCode);

      const usedByUser =
        coupon !== null &&
        (await tx.order.count({
          where: { userId, couponId: coupon.id },
        })) > 0;

      const validCoupon = validateCoupon(coupon, { subtotal, usedByUser });

      discount = calculateDiscount(validCoupon, subtotal);
      couponId = validCoupon.id;
    }

    const totals = calculateTotals(subtotal, discount);

    const items = cart.items.map((item) => ({
      quantity: item.quantity,
      unitPrice: item.variant.price,
      totalPrice: item.variant.price * item.quantity,
      variantId: item.variantId,
      productTitle: item.variant.product.title,
      variantName: item.variant.size ?? "",
    }));

    const orderInput: CreateOrderInput = {
      paymentMethod: data.paymentMethod,
      shippingFirstName: data.shippingFirstName,
      shippingLastName: data.shippingLastName,
      shippingEmail: data.shippingEmail,
      shippingPhone: data.shippingPhone,
      shippingCountry: data.shippingCountry,
      shippingState: data.shippingState,
      shippingCity: data.shippingCity,
      shippingZipCode: data.shippingZipCode,
      shippingAddress1: data.shippingAddress1,
      shippingAddress2: data.shippingAddress2,
      couponId,
    };

    const status =
      data.paymentMethod === "ONLINE" ? OrderStatus.PAID : OrderStatus.PENDING;

    const order = await createOrder(tx, {
      userId,
      status,
      data: orderInput,
      items,
      ...totals,
    });

    for (const item of cart.items) {
      await tx.productVariant.update({
        where: { id: item.variantId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    if (couponId) {
      await tx.coupon.update({
        where: { id: couponId },
        data: { usedCount: { increment: 1 } },
      });
    }

    await clearCart(tx, cart.id);

    return order;
  });
}
