import { NextResponse } from "next/server";

import { getCurrentCart } from "@/lib/cart/get-current-cart";
import { clearCart } from "@/lib/cart/clear-cart";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";

export async function GET() {
  try {
    const cart = await getCurrentCart();

    return NextResponse.json(cart);
  } catch (error) {
    console.error("GET_CART_ERROR:", error);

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

export async function DELETE() {
  try {
    const cart = await getCurrentCart();

    const clearedCart = await clearCart(prisma, cart.id);

    return NextResponse.json(clearedCart);
  } catch (error) {
    console.error("CLEAR_CART_ERROR:", error);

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
