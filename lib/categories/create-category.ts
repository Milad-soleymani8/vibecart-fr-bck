import { prisma } from "@/lib/prisma";

import { CreateCategoryInput } from "@/lib/validations/category";

import { categoryInclude } from "./category-include";

export async function createCategory(data: CreateCategoryInput) {
  return prisma.category.create({
    data,

    include: categoryInclude,
  });
}
