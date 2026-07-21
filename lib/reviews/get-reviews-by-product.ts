import { prisma } from "@/lib/prisma";
import { ReviewStatus } from "@/lib/generated/prisma/client";

import { reviewInclude } from "./review-include";

export async function getReviewsByProduct(
  productId: string,
  includeAll = false,
) {
  return prisma.review.findMany({
    where: {
      productId,
      ...(includeAll ? {} : { status: ReviewStatus.APPROVED }),
    },
    include: reviewInclude,
    orderBy: { createdAt: "desc" },
  });
}
