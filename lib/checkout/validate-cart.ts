import { CartWithRelations } from "@/lib/cart/cart-include";

import { CheckoutError } from "@/lib/errors";

export function validateCart(cart: CartWithRelations) {
  if (cart.items.length === 0) {
    throw new CheckoutError("Cart is empty.", 400);
  }

  for (const item of cart.items) {
    if (!item.variant.isActive) {
      throw new CheckoutError(
        `Product "${item.variant.product.title}" is no longer available.`,
        409,
      );
    }

    if (item.variant.stock < item.quantity) {
      throw new CheckoutError(
        `Only ${item.variant.stock} item(s) left for "${item.variant.product.title}".`,
        409,
      );
    }
  }

  return cart;
}
