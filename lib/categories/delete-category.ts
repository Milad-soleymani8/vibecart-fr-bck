import { prisma } from "@/lib/prisma";

import { categoryInclude } from "./category-include";

export async function deleteCategory(slug: string) {
  return prisma.category.update({
    where: {
      slug,
    },

    data: {
      isActive: false,
    },

    include: categoryInclude,
  });
}
