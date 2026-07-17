import { prisma } from "@/lib/prisma";

import { cartInclude } from "@/lib/cart/cart-include";
import { CreateOrderInput } from "@/lib/validations/order";

import { generateOrderNumber } from "./generate-order-number";
import { orderInclude } from "./order-include";

export async function createOrder(
  userId: string,
  data: CreateOrderInput,
) {
  return prisma.$transaction(async (tx) => {
    const cart = await tx.cart.findUnique({
      where: {
        userId,
      },

      include: cartInclude,
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }


    const subtotal = cart.items.reduce(
      (sum, item) =>
        sum + item.variant.price * item.quantity,
      0,
    );


    const discount = 0;

    const shippingCost = 0;

    const total =
      subtotal - discount + shippingCost;


    const order = await tx.order.create({
      data: {
        orderNumber: generateOrderNumber(),

        paymentMethod: data.paymentMethod,

        subtotal,
        discount,
        shippingCost,
        total,

        shippingFirstName:
          data.shippingFirstName,

        shippingLastName:
          data.shippingLastName,

        shippingEmail:
          data.shippingEmail,

        shippingPhone:
          data.shippingPhone,

        shippingCountry:
          data.shippingCountry,

        shippingState:
          data.shippingState,

        shippingCity:
          data.shippingCity,

        shippingZipCode:
          data.shippingZipCode,

        shippingAddress1:
          data.shippingAddress1,

        shippingAddress2:
          data.shippingAddress2,

        userId,

        couponId:
          data.couponId,

        items: {
          create: cart.items.map((item) => ({
            quantity: item.quantity,

            unitPrice: item.variant.price,

            totalPrice:
              item.variant.price *
              item.quantity,

            variantId:
              item.variantId,

            productTitle:
              item.variant.product.title,

            variantName:
              item.variant.size ?? "",
          })),
        },
      },

      include: orderInclude,
    });


    await tx.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });


    return order;
  });
}   