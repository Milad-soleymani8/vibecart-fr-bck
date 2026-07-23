"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  getAllReviews,
  updateReviewStatus,
  deleteReview,
} from "@/lib/api/admin-reviews";

export function useAdminReviews(status?: string) {
  return useQuery({
    queryKey: ["admin", "reviews", status ?? "all"],
    queryFn: () => getAllReviews(status),
  });
}

export function useUpdateReviewStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateReviewStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "reviews"] });
      toast.success("Review status updated.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}

export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteReview(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "reviews"] });
      toast.success("Review deleted.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Failed."),
  });
}
