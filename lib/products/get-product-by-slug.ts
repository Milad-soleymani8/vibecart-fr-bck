import { prisma } from "@/lib/prisma";

import { productInclude } from "./product-include";

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: {
      slug,
    },
    include: productInclude,
  });
}
