import type { PrismaDb } from "@/lib/prisma-db";

import { cartInclude } from "./cart-include";

export async function clearCart(db: PrismaDb, cartId: string) {
  await db.cartItem.deleteMany({
    where: {
      cartId,
    },
  });

  return db.cart.findUniqueOrThrow({
    where: {
      id: cartId,
    },

    include: cartInclude,
  });
}
