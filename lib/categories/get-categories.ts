import { prisma } from "@/lib/prisma";

import { categoryInclude } from "./category-include";

export async function getCategories() {
  return prisma.category.findMany({
    where: {
      isActive: true,
    },

    orderBy: {
      name: "asc",
    },

    include: categoryInclude,
  });
}
