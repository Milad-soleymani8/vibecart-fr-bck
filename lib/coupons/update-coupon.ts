import { prisma } from "@/lib/prisma";
import type { UpdateCouponInput } from "@/lib/validations/coupon";

export async function updateCoupon(id: string, data: UpdateCouponInput) {
  return prisma.coupon.update({ where: { id }, data });
}
