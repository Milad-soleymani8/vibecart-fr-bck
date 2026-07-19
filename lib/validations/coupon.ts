import { z } from "zod";

import { CouponType } from "@/lib/generated/prisma/client";

export const createCouponSchema = z.object({
  code: z.string().trim().min(3),
  type: z.nativeEnum(CouponType),
  value: z.number().positive(),
  minimumOrderAmount: z.number().positive().optional(),
  maximumDiscount: z.number().positive().optional(),
  usageLimit: z.number().int().positive().optional(),
  onePerUser: z.boolean().optional().default(false),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  isActive: z.boolean().optional().default(true),
});

export const updateCouponSchema = createCouponSchema.partial();

export const applyCouponSchema = z.object({
  code: z.string().trim().min(1),
});

export type CreateCouponInput = z.infer<typeof createCouponSchema>;
export type UpdateCouponInput = z.infer<typeof updateCouponSchema>;
export type ApplyCouponInput = z.infer<typeof applyCouponSchema>;
