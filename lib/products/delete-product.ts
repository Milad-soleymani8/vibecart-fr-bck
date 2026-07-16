import { prisma } from "@/lib/prisma";

import { productInclude } from "./product-include";

export async function deleteProduct(slug: string) {
  return prisma.product.update({
    where: {
      slug,
    },

    data: {
      isActive: false,
    },

    include: productInclude,
  });
}
