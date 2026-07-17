import { Prisma } from "@/lib/generated/prisma/client";

export const orderInclude = {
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
      createdAt: "asc" as const,
    },
  },

  user: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },

  coupon: true,
} satisfies Prisma.OrderInclude;


export type OrderWithRelations = Prisma.OrderGetPayload<{
  include: typeof orderInclude;
}>;