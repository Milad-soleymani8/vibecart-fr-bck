import { z } from "zod";

export const createHeroBannerSchema = z.object({
  key: z.string().trim().min(1),
  title: z.string().trim().optional(),
  subtitle: z.string().trim().optional(),
  description: z.string().trim().optional(),
  desktopImage: z.string().trim().min(1),
  mobileImage: z.string().trim().min(1),
  buttonText: z.string().trim().optional(),
  buttonUrl: z.string().trim().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
});

export const updateHeroBannerSchema = createHeroBannerSchema.partial();

export type CreateHeroBannerInput = z.infer<typeof createHeroBannerSchema>;
export type UpdateHeroBannerInput = z.infer<typeof updateHeroBannerSchema>;
