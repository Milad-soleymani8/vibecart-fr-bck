import { Prisma } from "@/lib/generated/prisma/client";

export const brandInclude = {
  products: {
    where: {
      isActive: true,
    },
  },
} satisfies Prisma.BrandInclude;

export type BrandWithRelations = Prisma.BrandGetPayload<{
  include: typeof brandInclude;
}>;
