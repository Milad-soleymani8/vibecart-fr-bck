import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedCrazyDeals(prisma: PrismaClient) {
  console.log("🌱 Seeding crazy deals...");

  const cerave = await prisma.product.findUnique({
    where: {
      slug: "cerave-hydrating-cleanser",
    },
  });

  const dior = await prisma.product.findUnique({
    where: {
      slug: "dior-sauvage-eau-de-parfum",
    },
  });

  const deals = [
    {
      key: "summer-skincare",

      title: "Summer Skincare Sale",
      description:
        "Refresh your skincare routine with up to 30% off selected products.",

      image: "/images/crazy-deals/skincare.webp",

      discountText: "UP TO 30% OFF",

      buttonText: "Shop Now",
      buttonUrl: "/category/skincare",

      isActive: true,
      sortOrder: 1,

      startsAt: new Date("2026-06-01"),
      expiresAt: new Date("2026-08-31"),

      productId: null,
    },

    {
      key: "dior-sauvage",

      title: "Dior Sauvage Special Offer",
      description:
        "Experience one of the world's most iconic fragrances at a limited-time price.",

      image: "/images/crazy-deals/dior-sauvage.webp",

      discountText: "SAVE 20%",

      buttonText: "Buy Now",
      buttonUrl: "/products/dior-sauvage-eau-de-parfum",

      isActive: true,
      sortOrder: 2,

      startsAt: null,
      expiresAt: null,

      productId: dior?.id ?? null,
    },

    {
      key: "cerave-cleanser",

      title: "Daily Skincare Essential",
      description: "Hydrating cleanser trusted by dermatologists worldwide.",

      image: "/images/crazy-deals/cerave.webp",

      discountText: "15% OFF",

      buttonText: "View Product",
      buttonUrl: "/products/cerave-hydrating-cleanser",

      isActive: true,
      sortOrder: 3,

      startsAt: null,
      expiresAt: null,

      productId: cerave?.id ?? null,
    },
  ];

  for (const deal of deals) {
    await prisma.crazyDeal.upsert({
      where: {
        key: deal.key,
      },
      update: deal,
      create: deal,
    });
  }

  console.log(`✅ ${deals.length} crazy deals seeded.`);
}
