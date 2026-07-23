import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getAllReviews } from "@/lib/reviews/get-all-reviews";
import { ReviewStatus } from "@/lib/generated/prisma/client";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const statusParam = new URL(request.url).searchParams.get("status");
    const status =
      statusParam &&
      Object.values(ReviewStatus).includes(statusParam as ReviewStatus)
        ? (statusParam as ReviewStatus)
        : undefined;

    const reviews = await getAllReviews(status);

    return NextResponse.json(reviews);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_ALL_REVIEWS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
