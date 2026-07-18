import { cartInclude } from "./cart-include";

import type { PrismaDb } from "@/lib/prisma-db";

type GetOrCreateCartOptions = {
  userId?: string;
  guestToken?: string;
};

export async function getOrCreateCart(
  db: PrismaDb,
  { userId, guestToken }: GetOrCreateCartOptions,
) {
  const existingCart = await db.cart.findFirst({
    where: {
      OR: [
        ...(userId
          ? [
              {
                userId,
              },
            ]
          : []),

        ...(guestToken
          ? [
              {
                guestToken,
              },
            ]
          : []),
      ],
    },

    include: cartInclude,
  });

  if (existingCart) {
    return existingCart;
  }

  return db.cart.create({
    data: {
      userId,
      guestToken,
    },

    include: cartInclude,
  });
}
