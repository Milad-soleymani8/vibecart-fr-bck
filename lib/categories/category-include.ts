import { Prisma } from "@/lib/generated/prisma/client";

export const categoryInclude = {
  parent: true,

  children: {
    orderBy: {
      name: "asc" as const,
    },
  },
} satisfies Prisma.CategoryInclude;

export type CategoryWithRelations = Prisma.CategoryGetPayload<{
  include: typeof categoryInclude;
}>;
