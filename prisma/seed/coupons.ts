import { CouponType, PrismaClient } from "../../lib/generated/prisma/client";

export async function seedCoupons(prisma: PrismaClient) {
  console.log("🌱 Seeding coupons...");

  const coupons = [
    {
      code: "WELCOME10",
      type: CouponType.PERCENTAGE,
      value: 10,
      minimumOrderAmount: 50,
      maximumDiscount: 20,
      usageLimit: 1000,
      onePerUser: true,
      startsAt: new Date("2026-01-01"),
      expiresAt: new Date("2026-12-31"),
      isActive: true,
    },
    {
      code: "SUMMER20",
      type: CouponType.PERCENTAGE,
      value: 20,
      minimumOrderAmount: 100,
      maximumDiscount: 50,
      usageLimit: 500,
      onePerUser: true,
      startsAt: new Date("2026-06-01"),
      expiresAt: new Date("2026-08-31"),
      isActive: true,
    },
    {
      code: "SAVE15",
      type: CouponType.FIXED,
      value: 15,
      minimumOrderAmount: 80,
      maximumDiscount: null,
      usageLimit: 300,
      onePerUser: false,
      startsAt: new Date("2026-01-01"),
      expiresAt: new Date("2026-12-31"),
      isActive: true,
    },
    {
      code: "BLACKFRIDAY",
      type: CouponType.PERCENTAGE,
      value: 30,
      minimumOrderAmount: 150,
      maximumDiscount: 100,
      usageLimit: 10000,
      onePerUser: true,
      startsAt: new Date("2026-11-20"),
      expiresAt: new Date("2026-11-30"),
      isActive: true,
    },
    {
      code: "VIP50",
      type: CouponType.FIXED,
      value: 50,
      minimumOrderAmount: 300,
      maximumDiscount: null,
      usageLimit: 100,
      onePerUser: true,
      startsAt: new Date("2026-01-01"),
      expiresAt: new Date("2026-12-31"),
      isActive: true,
    },
  ];

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: {
        code: coupon.code,
      },
      update: coupon,
      create: coupon,
    });
  }

  console.log(`✅ ${coupons.length} coupons seeded.`);
}
