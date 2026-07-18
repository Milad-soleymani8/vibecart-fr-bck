import { NextRequest, NextResponse } from "next/server";

import { getCurrentCart } from "@/lib/cart/get-current-cart";
import { addToCart } from "@/lib/cart/add-to-cart";
import { addToCartSchema } from "@/lib/validations/cart";
import { AppError } from "@/lib/errors";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const data = addToCartSchema.parse(body);

    const cart = await getCurrentCart();

    const updatedCart = await addToCart(cart.id, data);

    return NextResponse.json(updatedCart);
  } catch (error) {
    console.error("ADD_TO_CART_ERROR:", error);

    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }
    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
