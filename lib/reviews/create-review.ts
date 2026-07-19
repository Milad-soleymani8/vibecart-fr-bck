import { prisma } from "@/lib/prisma";
import type { CreateReviewInput } from "@/lib/validations/review";
import { AppError } from "@/lib/errors";

import { hasVerifiedPurchase } from "./has-verified-purchase";
import { reviewInclude } from "./review-include";

export async function createReview(
  userId: string,
  productId: string,
  data: CreateReviewInput,
) {
  const existing = await prisma.review.findUnique({
    where: { userId_productId: { userId, productId } },
  });

  if (existing) {
    throw new AppError("You have already reviewed this product.", 409);
  }

  const verified = await hasVerifiedPurchase(userId, productId);

  return prisma.review.create({
    data: { ...data, userId, productId, verified },
    include: reviewInclude,
  });
}
