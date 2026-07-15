import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedCarts(prisma: PrismaClient) {
  console.log("🌱 Seeding carts...");

  const users = await prisma.user.findMany({
    where: {
      email: {
        in: ["john@example.com", "sarah@example.com", "emily@example.com"],
      },
    },
  });

  const variants = await prisma.productVariant.findMany({
    take: 6,
    orderBy: {
      createdAt: "asc",
    },
  });

  if (users.length < 3 || variants.length < 6) {
    throw new Error("Users or variants missing.");
  }

  const carts = [
    {
      userId: users[0].id,
      variants: [
        {
          variantId: variants[0].id,
          quantity: 1,
        },
        {
          variantId: variants[1].id,
          quantity: 2,
        },
      ],
    },
    {
      userId: users[1].id,
      variants: [
        {
          variantId: variants[2].id,
          quantity: 1,
        },
        {
          variantId: variants[3].id,
          quantity: 1,
        },
      ],
    },
    {
      userId: users[2].id,
      variants: [
        {
          variantId: variants[4].id,
          quantity: 2,
        },
        {
          variantId: variants[5].id,
          quantity: 1,
        },
      ],
    },
  ];

  for (const cartData of carts) {
    const cart = await prisma.cart.upsert({
      where: {
        userId: cartData.userId,
      },
      update: {},
      create: {
        userId: cartData.userId,
      },
    });

    for (const item of cartData.variants) {
      await prisma.cartItem.upsert({
        where: {
          cartId_variantId: {
            cartId: cart.id,
            variantId: item.variantId,
          },
        },
        update: {
          quantity: item.quantity,
        },
        create: {
          cartId: cart.id,
          variantId: item.variantId,
          quantity: item.quantity,
        },
      });
    }
  }

  console.log(`✅ ${carts.length} carts seeded.`);
}
