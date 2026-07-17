import { prisma } from "@/lib/prisma";

import { cartInclude } from "./cart-include";

export async function clearCart(cartId: string) {
  await prisma.cartItem.deleteMany({
    where: {
      cartId,
    },
  });

  return prisma.cart.findUniqueOrThrow({
    where: {
      id: cartId,
    },

    include: cartInclude,
  });
}
