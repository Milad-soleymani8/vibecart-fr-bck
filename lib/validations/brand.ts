import { z } from "zod";

export const createBrandSchema = z.object({
  name: z.string().min(2, "Brand name must be at least 2 characters"),

  slug: z
    .string()
    .min(2, "Brand slug must be at least 2 characters")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug can only contain lowercase letters, numbers and hyphens",
    ),

  logo: z.string().optional().nullable(),

  isFeatured: z.boolean().optional().default(false),
});

export type CreateBrandInput = z.infer<typeof createBrandSchema>;
