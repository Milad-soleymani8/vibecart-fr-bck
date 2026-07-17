import { prisma } from "@/lib/prisma";

import { AddToCartInput } from "@/lib/validations/cart";

import { cartInclude } from "./cart-include";

export async function addToCart(cartId: string, data: AddToCartInput) {
  const { variantId, quantity } = data;
  console.log({
    cartId,
    variantId,
    quantity,
  });
  await prisma.cartItem.upsert({
    where: {
      cartId_variantId: {
        cartId,
        variantId,
      },
    },

    update: {
      quantity: {
        increment: quantity,
      },
    },

    create: {
      cartId,
      variantId,
      quantity,
    },
  });

  return prisma.cart.findUnique({
    where: {
      id: cartId,
    },

    include: cartInclude,
  });
}
