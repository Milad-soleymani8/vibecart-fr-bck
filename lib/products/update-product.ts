import { prisma } from "@/lib/prisma";

import { CreateProductInput } from "@/lib/validations/product";

import { buildProductData } from "./build-product-data";
import { productInclude } from "./product-include";

export async function updateProduct(slug: string, data: CreateProductInput) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUniqueOrThrow({
      where: {
        slug,
      },

      select: {
        id: true,
      },
    });

    await tx.product.update({
      where: {
        slug,
      },

      data: buildProductData(data),
    });

    await tx.productVariant.deleteMany({
      where: {
        productId: product.id,
      },
    });

    if (data.variants.length) {
      await tx.productVariant.createMany({
        data: data.variants.map((variant) => ({
          ...variant,
          productId: product.id,
        })),
      });
    }

    await tx.productImage.deleteMany({
      where: {
        productId: product.id,
      },
    });

    if (data.images.length) {
      await tx.productImage.createMany({
        data: data.images.map((image) => ({
          ...image,
          productId: product.id,
        })),
      });
    }

    return tx.product.findUniqueOrThrow({
      where: {
        slug,
      },

      include: productInclude,
    });
  });
}
