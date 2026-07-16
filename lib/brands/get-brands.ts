import { prisma } from "@/lib/prisma";

import { brandInclude } from "./brand-include";

export async function getBrands() {
  return prisma.brand.findMany({
    where: {
      isActive: true,
    },

    orderBy: {
      name: "asc",
    },

    include: brandInclude,
  });
}
