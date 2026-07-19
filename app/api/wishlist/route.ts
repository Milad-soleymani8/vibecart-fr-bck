import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getWishlist } from "@/lib/wishlist/get-wishlist";
import { addToWishlist } from "@/lib/wishlist/add-to-wishlist";
import { addToWishlistSchema } from "@/lib/validations/wishlist";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET() {
  try {
    const user = await getCurrentUserOrThrow();
    const wishlist = await getWishlist(user.id);

    return NextResponse.json(wishlist);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_WISHLIST_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUserOrThrow();

    const parsed = addToWishlistSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const item = await addToWishlist(user.id, parsed.data.productId);

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("ADD_WISHLIST_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
