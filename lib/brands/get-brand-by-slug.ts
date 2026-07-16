import { prisma } from "@/lib/prisma";

import { brandInclude } from "./brand-include";

export async function getBrandBySlug(slug: string) {
  return prisma.brand.findUnique({
    where: {
      slug,
      isActive: true,
    },

    include: brandInclude,
  });
}
