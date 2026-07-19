import type { Prisma } from "@/lib/generated/prisma/client";

export const wishlistInclude = {
  product: {
    select: {
      id: true,
      title: true,
      slug: true,
      displayPrice: true,
      displayOriginalPrice: true,
      displayDiscountPercent: true,
      images: {
        orderBy: { sortOrder: "asc" as const },
        take: 1,
      },
    },
  },
} satisfies Prisma.WishlistInclude;
