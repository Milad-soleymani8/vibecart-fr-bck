import { CartWithRelations } from "@/lib/cart/cart-include";

export function calculateSubtotal(cart: CartWithRelations) {
  return cart.items.reduce(
    (sum, item) => sum + item.variant.price * item.quantity,
    0,
  );
}

export function calculateTotals(subtotal: number, discount = 0) {
  const shippingCost = 0;
  const total = subtotal - discount + shippingCost;

  return { subtotal, discount, shippingCost, total };
}
