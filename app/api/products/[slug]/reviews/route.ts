import { NextRequest, NextResponse } from "next/server";

import { getProductBySlug } from "@/lib/products/get-product-by-slug";
import { getReviewsByProduct } from "@/lib/reviews/get-reviews-by-product";
import { createReview } from "@/lib/reviews/create-review";
import { createReviewSchema } from "@/lib/validations/review";
import { getCurrentUserOrThrow } from "@/lib/auth";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const reviews = await getReviewsByProduct(product.id);

    return NextResponse.json(reviews);
  } catch (error) {
    console.error("GET_PRODUCT_REVIEWS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const parsed = createReviewSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const review = await createReview(user.id, product.id, parsed.data);

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_REVIEW_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
