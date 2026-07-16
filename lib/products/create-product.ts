import { prisma } from "@/lib/prisma";

import { CreateProductInput } from "@/lib/validations/product";

import { productInclude } from "./product-include";
import { buildProductData } from "./build-product-data";

export async function createProduct(data: CreateProductInput) {
  return prisma.product.create({
    data: {
      ...buildProductData(data),

      variants: {
        create: data.variants,
      },

      images: {
        create: data.images,
      },
    },

    include: productInclude,
  });
}
