import { prisma } from "@/lib/prisma";

import { cartInclude } from "./cart-include";

export async function removeCartItem(id: string) {
  const item = await prisma.cartItem.delete({
    where: {
      id,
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
