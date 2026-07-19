import { prisma } from "@/lib/prisma";
import { ReviewStatus } from "@/lib/generated/prisma/client";
import type { UpdateReviewInput } from "@/lib/validations/review";

import { recalculateProductRating } from "./recalculate-product-rating";
import { reviewInclude } from "./review-include";

export async function updateReview(
  id: string,
  productId: string,
  data: UpdateReviewInput,
) {
  const review = await prisma.review.update({
    where: { id },
    data: { ...data, status: ReviewStatus.PENDING },
    include: reviewInclude,
  });

  await recalculateProductRating(productId);

  return review;
}
