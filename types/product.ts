import { Gender } from "@/lib/generated/prisma/enums";

export interface ProductImage {
  id: string;
  image: string;
  alt: string | null;
  sortOrder: number;
  productId: string;
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  stock: number;
  isDefault: boolean;
  isActive: boolean;
  productId: string;
  createdAt: string;
  updatedAt: string;
}

// Assumed minimal shape — adjust if the real Brand/Category models differ
export interface ProductBrand {
  id: string;
  name: string;
  slug: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  ingredients: string | null;
  benefits: string | null;
  displayPrice: number | null;
  displayOriginalPrice: number | null;
  displayDiscountPercent: number;
  gender: Gender;
  isFeatured: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  categoryId: string;
  brandId: string;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
  brand: ProductBrand;
  category: ProductCategory;
  defaultImage: ProductImage | null;
  images: ProductImage[];
  defaultVariant: ProductVariant | null;
  variants: ProductVariant[];
  faqs: ProductFaq[];
}

export interface ProductListParams {
  category?: string;
  categories?: string[];
  categoryId?: string;
  brand?: string;
  brands?: string[];
  genders?: string[];
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: "in-stock" | "out-of-stock";
  excludeId?: string;
  sort?: "price-asc" | "price-desc" | "rating" | "newest";
  page?: number;
  limit?: number;
  bestSeller?: boolean;
}

export interface ProductListResponse {
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
export interface ProductFaq {
  id: string;
  question: string;
  answer: string;
  productId: string;
  createdAt: string;
}
