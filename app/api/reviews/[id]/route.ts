import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getReviewById } from "@/lib/reviews/get-review-by-id";
import { updateReview } from "@/lib/reviews/update-review";
import { deleteReview } from "@/lib/reviews/delete-review";
import { updateReviewSchema } from "@/lib/validations/review";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { id } = await params;

    const existing = await getReviewById(id);

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json(
        { message: "Review not found" },
        { status: 404 },
      );
    }

    const parsed = updateReviewSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const review = await updateReview(id, existing.productId, parsed.data);

    return NextResponse.json(review);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_REVIEW_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { id } = await params;

    const existing = await getReviewById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Review not found" },
        { status: 404 },
      );
    }

    const isOwner = existing.userId === user.id;
    const isAdmin = user.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { message: "Review not found" },
        { status: 404 },
      );
    }

    const review = await deleteReview(id, existing.productId);

    return NextResponse.json(review);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_REVIEW_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
