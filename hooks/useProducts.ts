"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  getProductBySlug,
  getAllProductsAdmin,
  updateProduct,
} from "@/lib/api/products";
import type { ProductListParams } from "@/types/product";

export const productKeys = {
  all: ["products"] as const,
  list: (params: ProductListParams) =>
    [...productKeys.all, "list", params] as const,
  detail: (slug: string) => [...productKeys.all, "detail", slug] as const,
};

export function useProducts(params: ProductListParams = {}) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => getProducts(params),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: productKeys.detail(slug),
    queryFn: () => getProductBySlug(slug),
    enabled: !!slug,
  });
}
export function useAllProductsAdmin(params: ProductListParams = {}) {
  return useQuery({
    queryKey: [...productKeys.all, "admin", params],
    queryFn: () => getAllProductsAdmin(params),
  });
}

export function useToggleProductFlag() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      slug,
      field,
      value,
    }: {
      slug: string;
      field: "isBestSeller" | "isFeatured" | "isActive";
      value: boolean;
    }) => updateProduct(slug, { [field]: value }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}
