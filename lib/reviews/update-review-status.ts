import { prisma } from "@/lib/prisma";
import type { UpdateReviewStatusInput } from "@/lib/validations/review";

import { recalculateProductRating } from "./recalculate-product-rating";
import { reviewInclude } from "./review-include";

export async function updateReviewStatus(
  id: string,
  data: UpdateReviewStatusInput,
) {
  const review = await prisma.review.update({
    where: { id },
    data: { status: data.status },
    include: reviewInclude,
  });

  await recalculateProductRating(review.productId);

  return review;
}
