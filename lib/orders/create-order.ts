import type { OrderStatus } from "@/lib/generated/prisma/client";
import type { PrismaDb } from "@/lib/prisma-db";
import type { CreateOrderInput } from "@/lib/validations/order";

import { generateOrderNumber } from "./generate-order-number";
import { orderInclude } from "./order-include";

type CreateOrderItemInput = {
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  variantId: string;
  productTitle: string;
  variantName: string;
};

type CreateOrderParams = {
  userId: string;
  status: OrderStatus;
  data: CreateOrderInput;
  items: CreateOrderItemInput[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
};

export async function createOrder(
  db: PrismaDb,
  {
    userId,
    status,
    data,
    items,
    subtotal,
    discount,
    shippingCost,
    total,
  }: CreateOrderParams,
) {
  return db.order.create({
    data: {
      orderNumber: generateOrderNumber(),
      status,
      paymentMethod: data.paymentMethod,
      subtotal,
      discount,
      shippingCost,
      total,
      shippingFirstName: data.shippingFirstName,
      shippingLastName: data.shippingLastName,
      shippingEmail: data.shippingEmail,
      shippingPhone: data.shippingPhone,
      shippingCountry: data.shippingCountry,
      shippingState: data.shippingState,
      shippingCity: data.shippingCity,
      shippingZipCode: data.shippingZipCode,
      shippingAddress1: data.shippingAddress1,
      shippingAddress2: data.shippingAddress2,
      userId,
      couponId: data.couponId,
      items: {
        create: items,
      },
    },
    include: orderInclude,
  });
}
