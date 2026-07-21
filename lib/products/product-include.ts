import { Prisma } from "@/lib/generated/prisma/client";

export const productInclude = {
  brand: true,
  category: true,

  images: {
    orderBy: {
      sortOrder: "asc" as const,
    },
  },

  variants: {
    where: {
      isActive: true,
    },

    orderBy: {
      price: "asc" as const,
    },
  },

  faqs: {
    orderBy: {
      createdAt: "asc" as const,
    },
  },
} satisfies Prisma.ProductInclude;

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;
