import { prisma } from "@/lib/prisma";

import { categoryInclude } from "./category-include";

export async function getCategories() {
  return prisma.category.findMany({
    where: {
      parentId: null,
    },

    orderBy: {
      name: "asc",
    },

    include: categoryInclude,
  });
}
