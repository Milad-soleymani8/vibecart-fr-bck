import { prisma } from "@/lib/prisma";

export async function getSiteSettings() {
  return prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
}
