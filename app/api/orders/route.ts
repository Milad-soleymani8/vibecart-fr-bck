import { NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getOrders } from "@/lib/orders/get-orders";
import { AppError } from "@/lib/errors";

export async function GET() {
  try {
    const user = await getCurrentUserOrThrow();

    const orders = await getOrders(user.id);

    return NextResponse.json(orders);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_ORDERS_ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
