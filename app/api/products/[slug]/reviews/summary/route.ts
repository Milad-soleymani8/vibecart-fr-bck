import { NextResponse } from "next/server";

import { getProductBySlug } from "@/lib/products/get-product-by-slug";
import { getReviewSummary } from "@/lib/reviews/get-review-summary";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const summary = await getReviewSummary(product.id);

    return NextResponse.json(summary);
  } catch (error) {
    console.error("GET_REVIEW_SUMMARY_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
