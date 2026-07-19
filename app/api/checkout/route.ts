import { NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { checkout } from "@/lib/checkout/checkout";
import { checkoutSchema } from "@/lib/validations/checkout";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUserOrThrow();

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON body." },
        { status: 400 },
      );
    }

    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const order = await checkout(user.id, parsed.data);

    return NextResponse.json(
      {
        message: "Order placed successfully.",
        order: {
          id: order.id,
          orderNumber: order.orderNumber,
          status: order.status,
          total: order.total,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CHECKOUT_ERROR:", error);

    return NextResponse.json(
      { message: "Something went wrong while placing your order." },
      { status: 500 },
    );
  }
}
