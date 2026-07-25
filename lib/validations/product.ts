import { Gender } from "@/lib/generated/prisma/client";
import { z } from "zod";

export const productVariantSchema = z.object({
  sku: z.string().min(1),
  size: z.string().min(1),

  price: z.number().positive(),

  originalPrice: z.number().positive(),

  stock: z.number().int().min(0),

  isDefault: z.boolean().default(false),
});

export const productImageSchema = z.object({
  image: z.string().min(1),

  alt: z.string().optional(),

  sortOrder: z.number().int().min(1),
});

export const createProductSchema = z.object({
  title: z.string().min(1),

  slug: z.string().min(1),

  shortDescription: z.string(),

  description: z.string(),

  ingredients: z.string(),

  benefits: z.string(),

  gender: z.enum(Gender),

  brandId: z.string(),

  categoryId: z.string(),

  isFeatured: z.boolean().default(false),

  isBestSeller: z.boolean().default(false),

  isActive: z.boolean().default(true),

  variants: z.array(productVariantSchema).min(1),

  images: z.array(productImageSchema).default([]),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export const updateProductSchema = createProductSchema.partial();
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export const toggleProductFlagsSchema = z.object({
  isBestSeller: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export type ToggleProductFlagsInput = z.infer<typeof toggleProductFlagsSchema>;
