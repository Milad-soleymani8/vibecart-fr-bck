import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { Role } from "@/lib/generated/prisma/client";
import { mergeCart } from "@/lib/cart/merge-cart";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { firstName, lastName, email, password, phone } = body;

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { message: "Required fields are missing." },
        { status: 400 },
      );
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists." },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        password: hashedPassword,
        role: Role.CUSTOMER,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        role: true,
      },
    });

    /*
      Merge guest cart into the freshly created user's cart.
      Same isolation as login: never let this fail the registration itself.
    */
    const cookieStore = await cookies();
    const guestToken = cookieStore.get("guestToken")?.value;

    if (guestToken) {
      try {
        await mergeCart({ guestToken, userId: user.id });
      } catch (error) {
        console.error("CART_MERGE_ERROR:", error);
      }

      cookieStore.delete("guestToken");
    }

    return NextResponse.json(
      { message: "User registered successfully.", user },
      { status: 201 },
    );
  } catch (error) {
    console.error("REGISTER_ERROR:", error);

    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 },
    );
  }
}
