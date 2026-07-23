"use client";

import { useState } from "react";
import { Check, X, Trash2 } from "lucide-react";

import {
  useAdminReviews,
  useUpdateReviewStatus,
  useDeleteReview,
} from "@/hooks/useAdminReviews";

const STATUS_TABS = [
  { label: "All", value: undefined },
  { label: "Pending", value: "PENDING" },
  { label: "Approved", value: "APPROVED" },
  { label: "Rejected", value: "REJECTED" },
];

export default function AdminReviewsPage() {
  const [statusFilter, setStatusFilter] = useState<string | undefined>(
    "PENDING",
  );

  const { data: reviews, isPending } = useAdminReviews(statusFilter);
  const updateStatus = useUpdateReviewStatus();
  const deleteReview = useDeleteReview();

  function handleDelete(id: string) {
    if (confirm("Delete this review?")) deleteReview.mutate(id);
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">Reviews</h1>

      <div className="flex gap-2 mb-4">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
              statusFilter === tab.value
                ? "bg-neutral-900 text-white border-neutral-900"
                : "border-neutral-300 text-neutral-600 hover:border-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isPending && <p className="text-sm text-neutral-500">Loading...</p>}

      {!isPending && (!reviews || reviews.length === 0) && (
        <p className="text-sm text-neutral-500">No reviews found.</p>
      )}

      {!isPending && reviews && reviews.length > 0 && (
        <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left text-neutral-500">
              <tr>
                <th className="px-4 py-2.5">Product</th>
                <th className="px-4 py-2.5">User</th>
                <th className="px-4 py-2.5">Rating</th>
                <th className="px-4 py-2.5">Comment</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5">{review.product.title}</td>
                  <td className="px-4 py-2.5">
                    {review.user.firstName} {review.user.lastName}
                  </td>
                  <td className="px-4 py-2.5">{review.rating} ★</td>
                  <td className="px-4 py-2.5">
                    <span className="line-clamp-1 max-w-xs inline-block">
                      {review.comment}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        review.status === "APPROVED"
                          ? "bg-emerald-100 text-emerald-700"
                          : review.status === "REJECTED"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {review.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      {review.status !== "APPROVED" && (
                        <button
                          onClick={() =>
                            updateStatus.mutate({
                              id: review.id,
                              status: "APPROVED",
                            })
                          }
                          className="text-emerald-600 hover:text-emerald-800"
                          title="Approve"
                        >
                          <Check size={16} />
                        </button>
                      )}
                      {review.status !== "REJECTED" && (
                        <button
                          onClick={() =>
                            updateStatus.mutate({
                              id: review.id,
                              status: "REJECTED",
                            })
                          }
                          className="text-red-500 hover:text-red-700"
                          title="Reject"
                        >
                          <X size={16} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="text-neutral-400 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
