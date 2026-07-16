import { prisma } from "@/lib/prisma";

import { CreateBrandInput } from "@/lib/validations/brand";

import { brandInclude } from "./brand-include";

export async function createBrand(data: CreateBrandInput) {
  return prisma.brand.create({
    data,

    include: brandInclude,
  });
}
