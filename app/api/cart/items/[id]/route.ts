import { NextRequest, NextResponse } from "next/server";

import { getCurrentCart } from "@/lib/cart/get-current-cart";
import { updateCartItem } from "@/lib/cart/update-cart-item";
import { removeCartItem } from "@/lib/cart/remove-cart-item";
import { updateCartItemSchema } from "@/lib/validations/cart";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const parsed = updateCartItemSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const cart = await getCurrentCart();

    const updatedItem = await updateCartItem(
      prisma,
      cart.id,
      id,
      parsed.data.quantity,
    );

    return NextResponse.json(updatedItem);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_CART_ITEM_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(_: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    const cart = await getCurrentCart();

    const deletedItem = await removeCartItem(prisma, cart.id, id);

    return NextResponse.json(deletedItem);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_CART_ITEM_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
