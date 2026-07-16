import { prisma } from "@/lib/prisma";

import { buildProductFilters } from "./product-filters";
import { getProductSort } from "./product-sort";
import { productInclude } from "./product-include";

type GetProductsOptions = {
  searchParams: URLSearchParams;
  page: number;
  limit: number;
};

export async function getProducts({
  searchParams,
  page,
  limit,
}: GetProductsOptions) {
  const where = buildProductFilters(searchParams);

  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,

      skip,
      take: limit,

      orderBy: getProductSort(searchParams.get("sort") ?? "newest"),

      include: productInclude,
    }),

    prisma.product.count({
      where,
    }),
  ]);

  return {
    products,
    total,
  };
}
