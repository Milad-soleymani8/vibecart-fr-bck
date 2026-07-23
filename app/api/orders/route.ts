import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getOrders } from "@/lib/orders/get-orders";
import { getAllOrders } from "@/lib/orders/get-all-orders";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUserOrThrow();
    const isAdminRequest =
      new URL(request.url).searchParams.get("all") === "true";

    if (isAdminRequest) {
      if (user.role !== "ADMIN") {
        return NextResponse.json({ message: "Forbidden" }, { status: 403 });
      }
      const orders = await getAllOrders();
      return NextResponse.json(orders);
    }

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
