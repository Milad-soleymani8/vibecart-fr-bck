import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { removeFromWishlist } from "@/lib/wishlist/remove-from-wishlist";
import { AppError } from "@/lib/errors";

type RouteContext = { params: Promise<{ productId: string }> };

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { productId } = await params;

    const item = await removeFromWishlist(user.id, productId);

    return NextResponse.json(item);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("REMOVE_WISHLIST_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
