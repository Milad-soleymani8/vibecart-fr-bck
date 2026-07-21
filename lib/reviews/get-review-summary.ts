import { prisma } from "@/lib/prisma";
import { ReviewStatus } from "@/lib/generated/prisma/client";

export async function getReviewSummary(productId: string) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { averageRating: true, reviewCount: true },
  });

  const grouped = await prisma.review.groupBy({
    by: ["rating"],
    where: { productId, status: ReviewStatus.APPROVED },
    _count: { rating: true },
  });

  const total = product?.reviewCount ?? 0;

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const found = grouped.find((g) => g.rating === stars);
    const count = found?._count.rating ?? 0;

    return {
      stars,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });

  return {
    average: product?.averageRating ?? 0,
    total,
    breakdown,
  };
}
