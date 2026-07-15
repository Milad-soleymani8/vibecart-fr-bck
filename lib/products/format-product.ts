import { ProductWithRelations } from "./product-include";

export function formatProduct(product: ProductWithRelations) {
  const { images, variants, ...productData } = product;

  const defaultImage = images[0] ?? null;

  const defaultVariant =
    variants.find((variant) => variant.isDefault) ?? variants[0] ?? null;

  return {
    ...productData,
    defaultImage,
    images,
    defaultVariant,
    variants,
  };
}
