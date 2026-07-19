import { prisma } from "@/lib/prisma";

export async function getActiveHeroBanners() {
  const now = new Date();

  return prisma.heroBanner.findMany({
    where: {
      isActive: true,
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
      ],
    },
    orderBy: { sortOrder: "asc" },
  });
}
