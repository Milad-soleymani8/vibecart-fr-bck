import { cookies } from "next/headers";

import { verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrCreateCart } from "@/lib/cart/get-or-create-cart";
import { createGuestToken } from "@/lib/guest/create-guest-token";
import { AuthError } from "../errors";

export async function getCurrentCart() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  let userId: string | undefined;
  let guestToken: string | undefined;

  if (token) {
    try {
      const payload = await verifyToken(token);

      userId = payload.id as string;
    } catch (error) {
      cookieStore.delete("token");

      throw new AuthError("Session expired. Please login again.", 401);
    }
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

  return getOrCreateCart(prisma, {
    userId,
    guestToken,
  });
}
