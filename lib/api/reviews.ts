import type { Review, ReviewSummary, CreateReviewInput } from "@/types/review";
import { apiFetch } from "./client";
import type { AdminReview, ReviewStatus } from "@/types/review";

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? "Something went wrong.");
  }

  return data as T;
}

export async function getProductReviews(slug: string): Promise<Review[]> {
  const res = await fetch(`/api/products/${slug}/reviews`, {
    cache: "no-store",
  });
  return handleResponse<Review[]>(res);
}

export async function getProductReviewSummary(
  slug: string,
): Promise<ReviewSummary> {
  const res = await fetch(`/api/products/${slug}/reviews/summary`, {
    cache: "no-store",
  });
  return handleResponse<ReviewSummary>(res);
}

export async function createReview(
  slug: string,
  data: CreateReviewInput,
): Promise<Review> {
  const res = await fetch(`/api/products/${slug}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse<Review>(res);
}

export function getAllReviews() {
  return apiFetch<AdminReview[]>("/api/reviews");
}

export function updateReviewStatus(id: string, status: ReviewStatus) {
  return apiFetch<AdminReview>(`/api/reviews/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function deleteReview(id: string) {
  return apiFetch<AdminReview>(`/api/reviews/${id}`, { method: "DELETE" });
}
