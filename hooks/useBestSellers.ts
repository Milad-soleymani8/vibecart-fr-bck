"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api/products";
import type { ProductListParams } from "@/types/product";

export const bestSellersKeys = {
  all: ["best-sellers"] as const,
  list: (params: ProductListParams) =>
    [...bestSellersKeys.all, params] as const,
};

export function useBestSellers(limit = 4) {
  return useQuery({
    queryKey: bestSellersKeys.list({ bestSeller: true, limit }),
    queryFn: () => getProducts({ bestSeller: true, limit }),
  });
}
