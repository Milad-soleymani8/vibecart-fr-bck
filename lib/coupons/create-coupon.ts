import { prisma } from "@/lib/prisma";
import type { CreateCouponInput } from "@/lib/validations/coupon";
import { AppError } from "@/lib/errors";

export async function createCoupon(data: CreateCouponInput) {
  const existing = await prisma.coupon.findUnique({
    where: { code: data.code },
  });

  if (existing) {
    throw new AppError("A coupon with this code already exists.", 409);
  }

  return prisma.coupon.create({ data });
}
