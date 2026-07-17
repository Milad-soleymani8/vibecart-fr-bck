import { NextRequest, NextResponse } from "next/server";

import { addToCartSchema } from "@/lib/validations/cart";
import { addToCart } from "@/lib/cart/add-to-cart";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { cartId, ...itemData } = body;

    const data = addToCartSchema.parse(itemData);

    const cart = await addToCart(cartId, data);

    return NextResponse.json(cart);
  } catch (error) {
    console.error("ADD_TO_CART_ERROR:", error);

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
