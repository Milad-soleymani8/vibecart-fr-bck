import { prisma } from "@/lib/prisma";

import { brandInclude } from "./brand-include";

export async function deleteBrand(slug: string) {
  return prisma.brand.update({
    where: {
      slug,
    },

    data: {
      isActive: false,
    },

    include: brandInclude,
  });
}
