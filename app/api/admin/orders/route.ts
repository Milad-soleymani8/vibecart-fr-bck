import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getAllOrders } from "@/lib/orders/get-all-orders";
import { OrderStatus } from "@/lib/generated/prisma/client";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const searchParams = new URL(request.url).searchParams;
    const statusParam = searchParams.get("status");
    const status =
      statusParam &&
      Object.values(OrderStatus).includes(statusParam as OrderStatus)
        ? (statusParam as OrderStatus)
        : undefined;

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 20, 100);

    const result = await getAllOrders(status, page, limit);

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_ALL_ORDERS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
