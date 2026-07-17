import { prisma } from "@/lib/prisma";

import { cartInclude } from "./cart-include";

type GetOrCreateCartOptions = {
  userId?: string;
  guestToken?: string;
};

export async function getOrCreateCart({
  userId,
  guestToken,
}: GetOrCreateCartOptions) {
  const existingCart = await prisma.cart.findFirst({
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

  return prisma.cart.create({
    data: {
      userId,
      guestToken,
    },

    include: cartInclude,
  });
}
