import { prisma } from "@/lib/prisma";

export async function getReviewById(id: string) {
  return prisma.review.findUnique({ where: { id } });
}
