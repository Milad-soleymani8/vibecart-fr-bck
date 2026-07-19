import { prisma } from "@/lib/prisma";

export async function getCouponById(id: string) {
  return prisma.coupon.findUnique({ where: { id } });
}
