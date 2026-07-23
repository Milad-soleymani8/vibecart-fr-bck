import { prisma } from "@/lib/prisma";
import { ReviewStatus } from "@/lib/generated/prisma/client";

export async function getAllReviews(status?: ReviewStatus) {
  return prisma.review.findMany({
    where: status ? { status } : {},
    include: {
      user: { select: { id: true, firstName: true, lastName: true } },
      product: { select: { id: true, title: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}
