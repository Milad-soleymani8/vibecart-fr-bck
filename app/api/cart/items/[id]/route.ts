import { NextRequest, NextResponse } from "next/server";

import { updateCartItemSchema } from "@/lib/validations/cart";

import { updateCartItem } from "@/lib/cart/update-cart-item";
import { removeCartItem } from "@/lib/cart/remove-cart-item";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

/* -------------------------------------------------------------------------- */
/*                                  PATCH                                     */
/* -------------------------------------------------------------------------- */

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const { id } = await context.params;

    const body = updateCartItemSchema.parse(await request.json());

    const cart = await updateCartItem(id, body);

    return NextResponse.json(cart);
  } catch (error) {
    console.error("UPDATE_CART_ITEM_ERROR:", error);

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

/* -------------------------------------------------------------------------- */
/*                                  DELETE                                    */
/* -------------------------------------------------------------------------- */

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const { id } = await context.params;

    const cart = await removeCartItem(id);

    return NextResponse.json(cart);
  } catch (error) {
    console.error("REMOVE_CART_ITEM_ERROR:", error);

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
