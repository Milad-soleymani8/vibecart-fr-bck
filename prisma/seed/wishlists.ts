import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedWishlists(prisma: PrismaClient) {
  console.log("🌱 Seeding wishlists...");

  const admin = await prisma.user.findUnique({
    where: { email: "admin@vibecart.com" },
  });

  const customer = await prisma.user.findUnique({
    where: { email: "john@example.com" },
  });

  if (!admin || !customer) {
    throw new Error("Seed users first.");
  }

  const products = await prisma.product.findMany({
    take: 6,
    orderBy: {
      createdAt: "asc",
    },
  });

  if (products.length < 6) {
    throw new Error("Seed products first.");
  }

  const wishlists = [
    {
      userId: admin.id,
      productId: products[0].id,
    },
    {
      userId: admin.id,
      productId: products[1].id,
    },
    {
      userId: admin.id,
      productId: products[2].id,
    },
    {
      userId: customer.id,
      productId: products[3].id,
    },
    {
      userId: customer.id,
      productId: products[4].id,
    },
    {
      userId: customer.id,
      productId: products[5].id,
    },
  ];

  for (const wishlist of wishlists) {
    await prisma.wishlist.upsert({
      where: {
        userId_productId: {
          userId: wishlist.userId,
          productId: wishlist.productId,
        },
      },
      update: {},
      create: wishlist,
    });
  }

  console.log(`✅ ${wishlists.length} wishlist items seeded.`);
}
