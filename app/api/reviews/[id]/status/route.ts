import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getReviewById } from "@/lib/reviews/get-review-by-id";
import { updateReviewStatus } from "@/lib/reviews/update-review-status";
import { updateReviewStatusSchema } from "@/lib/validations/review";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { id } = await params;

    const existing = await getReviewById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Review not found" },
        { status: 404 },
      );
    }

    const parsed = updateReviewStatusSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const review = await updateReviewStatus(id, parsed.data);

    return NextResponse.json(review);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_REVIEW_STATUS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
