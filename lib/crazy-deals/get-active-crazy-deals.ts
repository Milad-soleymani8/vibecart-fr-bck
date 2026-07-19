import { prisma } from "@/lib/prisma";

export async function getActiveCrazyDeals() {
  const now = new Date();

  return prisma.crazyDeal.findMany({
    where: {
      isActive: true,
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
      ],
    },
    include: { product: { select: { id: true, slug: true, title: true } } },
    orderBy: { sortOrder: "asc" },
  });
}
