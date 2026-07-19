import { prisma } from "@/lib/prisma";
import { ReviewStatus } from "@/lib/generated/prisma/client";

export async function recalculateProductRating(productId: string) {
  const aggregate = await prisma.review.aggregate({
    where: { productId, status: ReviewStatus.APPROVED },
    _avg: { rating: true },
    _count: { rating: true },
  });

  await prisma.product.update({
    where: { id: productId },
    data: {
      averageRating: aggregate._avg.rating ?? 0,
      reviewCount: aggregate._count.rating,
    },
  });
}
