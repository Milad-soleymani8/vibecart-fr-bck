import { Prisma } from "@/lib/generated/prisma/client";

export const cartInclude = {
  items: {
    include: {
      variant: {
        include: {
          product: {
            include: {
              images: {
                orderBy: {
                  sortOrder: "asc" as const,
                },
              },

              brand: true,
              category: true,
            },
          },
        },
      },
    },

    orderBy: {
      createdAt: "desc" as const,
    },
  },
} satisfies Prisma.CartInclude;

export type CartWithRelations = Prisma.CartGetPayload<{
  include: typeof cartInclude;
}>;
