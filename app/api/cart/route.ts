import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { verifyToken } from "@/lib/auth";
import { getOrCreateCart } from "@/lib/cart/get-or-create-cart";
import { clearCart } from "@/lib/cart/clear-cart";
import { createGuestToken } from "@/lib/guest/create-guest-token";

export async function GET() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    let userId: string | undefined;
    let guestToken: string | undefined;

    if (token) {
      const payload = await verifyToken(token);

      userId = payload.id as string;
    }

    if (!userId) {
      guestToken = cookieStore.get("guestToken")?.value;

      if (!guestToken) {
        guestToken = createGuestToken();

        cookieStore.set({
          name: "guestToken",
          value: guestToken,
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
        });
      }
    }

    const cart = await getOrCreateCart({
      userId,
      guestToken,
    });

    return NextResponse.json(cart);
  } catch (error) {
    console.error("GET_CART_ERROR:", error);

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

export async function DELETE() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    let userId: string | undefined;
    let guestToken: string | undefined;

    if (token) {
      const payload = await verifyToken(token);

      userId = payload.id as string;
    }

    if (!userId) {
      guestToken = cookieStore.get("guestToken")?.value;
    }

    const cart = await getOrCreateCart({
      userId,
      guestToken,
    });

    const clearedCart = await clearCart(cart.id);

    return NextResponse.json(clearedCart);
  } catch (error) {
    console.error("CLEAR_CART_ERROR:", error);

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
