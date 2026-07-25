export interface ProductVariantInput {
  sku: string;
  size: string;
  price: number;
  originalPrice: number;
  stock: number;
  isDefault: boolean;
}

export interface ProductImageInput {
  image: string;
  sortOrder: number;
  alt?: string;
}

export interface ProductInput {
  title: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  ingredients?: string;
  benefits?: string;
  gender: "MEN" | "WOMEN" | "UNISEX";
  brandId: string;
  categoryId: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  variants: ProductVariantInput[];
  images: ProductImageInput[];
}
