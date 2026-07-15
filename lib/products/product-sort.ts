import { Prisma } from "@/lib/generated/prisma/client";

export function getProductSort(
  sort: string,
): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price-asc":
      return {
        displayPrice: "asc",
      };

    case "price-desc":
      return {
        displayPrice: "desc",
      };

    case "rating":
      return {
        averageRating: "desc",
      };

    default:
      return {
        createdAt: "desc",
      };
  }
}
