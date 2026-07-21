"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getProductReviews,
  getProductReviewSummary,
  createReview,
} from "@/lib/api/reviews";
import type { CreateReviewInput } from "@/types/review";

export const reviewKeys = {
  all: ["reviews"] as const,
  list: (slug: string) => [...reviewKeys.all, "list", slug] as const,
  summary: (slug: string) => [...reviewKeys.all, "summary", slug] as const,
};

export function useProductReviews(slug: string) {
  return useQuery({
    queryKey: reviewKeys.list(slug),
    queryFn: () => getProductReviews(slug),
    enabled: !!slug,
  });
}

export function useProductReviewSummary(slug: string) {
  return useQuery({
    queryKey: reviewKeys.summary(slug),
    queryFn: () => getProductReviewSummary(slug),
    enabled: !!slug,
  });
}

export function useCreateReview(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateReviewInput) => createReview(slug, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reviewKeys.summary(slug) });
    },
  });
}
