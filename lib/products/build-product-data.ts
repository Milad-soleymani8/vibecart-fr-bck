import { CreateProductInput } from "@/lib/validations/product";

import { calculateDisplayPrice } from "./calculate-display-price";

export function buildProductData(data: CreateProductInput) {
  const defaultVariant =
    data.variants.find((variant) => variant.isDefault) ?? data.variants[0];

  const display = calculateDisplayPrice({
    price: defaultVariant.price,
    originalPrice: defaultVariant.originalPrice,
  });

  return {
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
  };
}
