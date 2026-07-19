import { z } from "zod";

import { ReviewStatus } from "@/lib/generated/prisma/client";

export const createReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().max(120).optional(),
  comment: z.string().trim().min(1),
});

export const updateReviewSchema = createReviewSchema.partial();

export const updateReviewStatusSchema = z.object({
  status: z.enum(ReviewStatus),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;
export type UpdateReviewStatusInput = z.infer<typeof updateReviewStatusSchema>;
