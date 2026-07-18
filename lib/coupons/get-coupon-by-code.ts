import type { PrismaDb } from "@/lib/prisma-db";

export async function getCouponByCode(db: PrismaDb, code: string) {
  return db.coupon.findUnique({ where: { code } });
}
