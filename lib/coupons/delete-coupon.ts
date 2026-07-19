import { prisma } from "@/lib/prisma";

export async function deleteCoupon(id: string) {
  return prisma.coupon.delete({ where: { id } });
}
