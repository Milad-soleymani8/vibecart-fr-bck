import { prisma } from "@/lib/prisma";

import { recalculateProductRating } from "./recalculate-product-rating";

export async function deleteReview(id: string, productId: string) {
  const review = await prisma.review.delete({ where: { id } });

  await recalculateProductRating(productId);

  return review;
}
