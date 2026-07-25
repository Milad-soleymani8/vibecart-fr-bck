import { prisma } from "@/lib/prisma";

import { CreateProductInput } from "@/lib/validations/product";

import { buildProductData } from "./build-product-data";
import { productInclude } from "./product-include";

export async function updateProduct(slug: string, data: CreateProductInput) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUniqueOrThrow({
      where: { slug },
      select: { id: true },
    });

    await tx.product.update({
      where: { slug },
      data: buildProductData(data),
    });

    const existingVariants = await tx.productVariant.findMany({
      where: { productId: product.id },
      select: { id: true, sku: true },
    });

    const incomingSkus = new Set(data.variants.map((v) => v.sku));
    const removedVariants = existingVariants.filter(
      (v) => !incomingSkus.has(v.sku),
    );

    for (const variant of removedVariants) {
      const orderCount = await tx.orderItem.count({
        where: { variantId: variant.id },
      });

      if (orderCount > 0) {
        await tx.productVariant.update({
          where: { id: variant.id },
          data: { isActive: false },
        });
      } else {
        await tx.productVariant.delete({ where: { id: variant.id } });
      }
    }

    for (const variant of data.variants) {
      const existing = existingVariants.find((v) => v.sku === variant.sku);

      if (existing) {
        await tx.productVariant.update({
          where: { id: existing.id },
          data: { ...variant, isActive: true },
        });
      } else {
        await tx.productVariant.create({
          data: { ...variant, productId: product.id },
        });
      }
    }

    await tx.productImage.deleteMany({ where: { productId: product.id } });

    if (data.images.length) {
      await tx.productImage.createMany({
        data: data.images.map((image) => ({ ...image, productId: product.id })),
      });
    }

    return tx.product.findUniqueOrThrow({
      where: { slug },
      include: productInclude,
    });
  });
}
