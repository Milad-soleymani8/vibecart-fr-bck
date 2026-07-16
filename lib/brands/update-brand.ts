import { prisma } from "@/lib/prisma";

import { CreateBrandInput } from "@/lib/validations/brand";

import { brandInclude } from "./brand-include";

export async function updateBrand(slug: string, data: CreateBrandInput) {
  return prisma.brand.update({
    where: {
      slug,
    },

    data: {
      name: data.name,
      slug: data.slug,
      logo: data.logo,
      isFeatured: data.isFeatured,
    },

    include: brandInclude,
  });
}
