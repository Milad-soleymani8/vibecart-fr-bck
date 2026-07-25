import { apiFetch } from "./client";
import type {
  Product,
  ProductListParams,
  ProductListResponse,
} from "@/types/product";
import type { ProductInput } from "@/types/admin-product";

export function getProducts(params: ProductListParams = {}) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set("category", params.category);
  if (params.categories?.length)
    searchParams.set("categories", params.categories.join(","));
  if (params.categoryId) searchParams.set("categoryId", params.categoryId);
  if (params.brand) searchParams.set("brand", params.brand);
  if (params.brands?.length)
    searchParams.set("brands", params.brands.join(","));
  if (params.genders?.length)
    searchParams.set("genders", params.genders.join(","));
  if (params.search) searchParams.set("search", params.search);
  if (params.availability)
    searchParams.set("availability", params.availability);
  if (params.minPrice !== undefined)
    searchParams.set("minPrice", String(params.minPrice));
  if (params.maxPrice !== undefined)
    searchParams.set("maxPrice", String(params.maxPrice));
  if (params.excludeId) searchParams.set("excludeId", params.excludeId);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.bestSeller) searchParams.set("bestSeller", "true");
  const query = searchParams.toString();

  return apiFetch<ProductListResponse>(
    `/api/products${query ? `?${query}` : ""}`,
  );
}

export function getProductBySlug(slug: string) {
  return apiFetch<Product>(`/api/products/${slug}`);
}

export function updateProduct(
  slug: string,
  data: Partial<{
    isBestSeller: boolean;
    isFeatured: boolean;
    isActive: boolean;
  }>,
) {
  return apiFetch<Product>(`/api/products/${slug}`, {
    method: "PATCH",
    body: data,
  });
}

export function getAllProductsAdmin(params: ProductListParams = {}) {
  const searchParams = new URLSearchParams();
  searchParams.set("all", "true");
  if (params.search) searchParams.set("search", params.search);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));

  return apiFetch<ProductListResponse>(
    `/api/products?${searchParams.toString()}`,
  );
}

export function createProduct(data: ProductInput) {
  return apiFetch<Product>("/api/products", { method: "POST", body: data });
}

export function replaceProduct(slug: string, data: ProductInput) {
  return apiFetch<Product>(`/api/products/${slug}`, {
    method: "PUT",
    body: data,
  });
}

export function deleteProduct(slug: string) {
  return apiFetch<Product>(`/api/products/${slug}`, { method: "DELETE" });
}
