import { prisma } from "@/lib/prisma";

import { CreateCategoryInput } from "@/lib/validations/category";

import { categoryInclude } from "./category-include";

export async function updateCategory(slug: string, data: CreateCategoryInput) {
  return prisma.category.update({
    where: {
      slug,
    },

    data: {
      name: data.name,
      slug: data.slug,
      image: data.image,
      isFeatured: data.isFeatured,
      parentId: data.parentId,
    },

    include: categoryInclude,
  });
}
