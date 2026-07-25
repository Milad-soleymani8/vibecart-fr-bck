"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  getProductBySlug,
  getAllProductsAdmin,
  updateProduct,
} from "@/lib/api/products";
import type { ProductListParams } from "@/types/product";
import {
  createProduct,
  replaceProduct,
  deleteProduct,
} from "@/lib/api/products";
import type { ProductInput } from "@/types/admin-product";
import { toast } from "sonner";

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

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProductInput) => createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success("Product created.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to create product.",
      ),
  });
}

export function useReplaceProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: ProductInput }) =>
      replaceProduct(slug, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success("Product updated.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to update product.",
      ),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => deleteProduct(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success("Product deleted.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to delete product.",
      ),
  });
}
