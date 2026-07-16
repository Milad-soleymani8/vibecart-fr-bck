import { BrandWithRelations } from "./brand-include";

export function formatBrand(brand: BrandWithRelations) {
  return {
    id: brand.id,

    name: brand.name,
    slug: brand.slug,

    logo: brand.logo,
    isFeatured: brand.isFeatured,

    products: brand.products,

    createdAt: brand.createdAt,
    updatedAt: brand.updatedAt,
  };
}
