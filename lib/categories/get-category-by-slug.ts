import { prisma } from "@/lib/prisma";

import { categoryInclude } from "./category-include";

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: {
      slug,
      isActive: true,
    },

    include: categoryInclude,
  });
}
