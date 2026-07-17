import { prisma } from "@/lib/prisma";

import { UpdateCartItemInput } from "@/lib/validations/cart";

import { cartInclude } from "./cart-include";

export async function updateCartItem(id: string, data: UpdateCartItemInput) {
  const item = await prisma.cartItem.update({
    where: {
      id,
    },

    data: {
      quantity: data.quantity,
    },

    select: {
      cartId: true,
    },
  });

  return prisma.cart.findUniqueOrThrow({
    where: {
      id: item.cartId,
    },

    include: cartInclude,
  });
}
