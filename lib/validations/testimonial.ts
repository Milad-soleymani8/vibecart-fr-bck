import { z } from "zod";

export const createTestimonialSchema = z.object({
  key: z.string().trim().min(1),
  name: z.string().trim().min(1),
  instagramId: z.string().trim().optional(),
  image: z.string().trim().optional(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(1),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
