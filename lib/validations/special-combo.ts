import { z } from "zod";

export const createSpecialComboSchema = z.object({
  title: z.string().trim().min(1),
  key: z.string().trim().min(1),
  description: z.string().trim().optional(),
  image: z.string().trim().min(1),
  buttonText: z.string().trim().optional(),
  buttonUrl: z.string().trim().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const updateSpecialComboSchema = createSpecialComboSchema.partial();

export type CreateSpecialComboInput = z.infer<typeof createSpecialComboSchema>;
export type UpdateSpecialComboInput = z.infer<typeof updateSpecialComboSchema>;
