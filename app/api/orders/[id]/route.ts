import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

import { getOrder } from "@/lib/orders/get-order";
import { orderInclude } from "@/lib/orders/order-include";

import { updateOrderStatusSchema } from "@/lib/validations/order";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/* -------------------------------------------------------------------------- */
/*                                    GET                                     */
/* -------------------------------------------------------------------------- */

export async function GET(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    const order = await getOrder(id);

    if (!order) {
      return NextResponse.json(
        {
          message: "Order not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("GET_ORDER_ERROR:", error);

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
/*                                  PATCH                                     */
/* -------------------------------------------------------------------------- */

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const body = updateOrderStatusSchema.parse(await request.json());

    const order = await prisma.order.update({
      where: {
        id,
      },

      data: {
        status: body.status,
      },

      include: orderInclude,
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("UPDATE_ORDER_STATUS_ERROR:", error);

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
