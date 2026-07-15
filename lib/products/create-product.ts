import { prisma } from "@/lib/prisma";

import { CreateProductInput } from "@/lib/validations/product";

import { calculateDisplayPrice } from "./calculate-display-price";
import { productInclude } from "./product-include";

export async function createProduct(data: CreateProductInput) {
  const defaultVariant =
    data.variants.find((variant) => variant.isDefault) ?? data.variants[0];

  const display = calculateDisplayPrice({
    price: defaultVariant.price,
    originalPrice: defaultVariant.originalPrice,
  });

  return prisma.product.create({
    data: {
      title: data.title,
      slug: data.slug,

      shortDescription: data.shortDescription,
      description: data.description,

      ingredients: data.ingredients,
      benefits: data.benefits,

      gender: data.gender,

      brandId: data.brandId,
      categoryId: data.categoryId,

      isFeatured: data.isFeatured,
      isBestSeller: data.isBestSeller,
      isActive: data.isActive,

      ...display,

      variants: {
        create: data.variants.map((variant) => ({
          ...variant,
        })),
      },

      images: {
        create: data.images.map((image) => ({
          ...image,
        })),
      },
    },

    include: productInclude,
  });
}
