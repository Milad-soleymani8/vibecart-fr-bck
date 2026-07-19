import { z } from "zod";

export const createBlogImageSchema = z.object({
  key: z.string().trim().min(1),
  image: z.string().trim().min(1),
  alt: z.string().trim().optional(),
  link: z.string().trim().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const updateBlogImageSchema = createBlogImageSchema.partial();

export type CreateBlogImageInput = z.infer<typeof createBlogImageSchema>;
export type UpdateBlogImageInput = z.infer<typeof updateBlogImageSchema>;
