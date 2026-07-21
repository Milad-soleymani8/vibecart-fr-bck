import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrder } from "@/lib/orders/get-order";
import { orderInclude } from "@/lib/orders/order-include";
import { updateOrderStatusSchema } from "@/lib/validations/order";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

/* -------------------------------------------------------------------------- */
/*                                    GET                                     */
/* -------------------------------------------------------------------------- */

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { id } = await params;

    const order = await getOrder(id);

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    const isOwner = order.userId === user.id;
    const isAdmin = user.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_ORDER_ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                  PATCH                                     */
/* -------------------------------------------------------------------------- */

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();

    if (user.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;

    const parsed = updateOrderStatusSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const order = await prisma.order.update({
      where: { id },
      data: { status: parsed.data.status },
      include: orderInclude,
    });

    return NextResponse.json(order);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_ORDER_STATUS_ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
