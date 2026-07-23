import { apiFetch } from "./client";
import type { AdminReview } from "@/types/admin-review";

export function getAllReviews(status?: string) {
  const query = status ? `?status=${status}` : "";
  return apiFetch<AdminReview[]>(`/api/admin/reviews${query}`);
}

export function updateReviewStatus(id: string, status: string) {
  return apiFetch<AdminReview>(`/api/reviews/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
}

export function deleteReview(id: string) {
  return apiFetch<AdminReview>(`/api/reviews/${id}`, { method: "DELETE" });
}
