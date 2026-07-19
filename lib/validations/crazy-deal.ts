import { z } from "zod";

export const createCrazyDealSchema = z.object({
  title: z.string().trim().min(1),
  key: z.string().trim().min(1),
  description: z.string().trim().optional(),
  image: z.string().trim().min(1),
  discountText: z.string().trim().optional(),
  buttonText: z.string().trim().optional(),
  buttonUrl: z.string().trim().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  productId: z.string().optional(),
});

export const updateCrazyDealSchema = createCrazyDealSchema.partial();

export type CreateCrazyDealInput = z.infer<typeof createCrazyDealSchema>;
export type UpdateCrazyDealInput = z.infer<typeof updateCrazyDealSchema>;
