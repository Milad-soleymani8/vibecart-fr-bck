import { prisma } from "@/lib/prisma";

export async function mergeCart({
  guestToken,
  userId,
}: {
  guestToken: string;
  userId: string;
}) {
  return prisma.$transaction(async (tx) => {
    const guestCart = await tx.cart.findUnique({
      where: {
        guestToken,
      },
      include: {
        items: true,
      },
    });

    if (!guestCart || guestCart.items.length === 0) {
      return null;
    }

    const userCart = await tx.cart.upsert({
      where: {
        userId,
      },
      update: {},
      create: {
        userId,
      },
    });

    for (const item of guestCart.items) {
      await tx.cartItem.upsert({
        where: {
          cartId_variantId: {
            cartId: userCart.id,
            variantId: item.variantId,
          },
        },

        update: {
          quantity: {
            increment: item.quantity,
          },
        },

        create: {
          cartId: userCart.id,
          variantId: item.variantId,
          quantity: item.quantity,
        },
      });
    }

    await tx.cart.delete({
      where: {
        id: guestCart.id,
      },
    });

    return userCart;
  });
}
