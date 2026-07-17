import { z } from "zod";

import { OrderStatus, PaymentMethod } from "@/lib/generated/prisma/client";

/* -------------------------------------------------------------------------- */
/*                              CREATE ORDER                                  */
/* -------------------------------------------------------------------------- */

export const createOrderSchema = z.object({
  paymentMethod: z.nativeEnum(PaymentMethod),

  shippingFirstName: z.string().min(1),
  shippingLastName: z.string().min(1),

  shippingEmail: z.string().email(),
  shippingPhone: z.string().min(5),

  shippingCountry: z.string().min(1),
  shippingState: z.string().min(1),
  shippingCity: z.string().min(1),
  shippingZipCode: z.string().min(1),

  shippingAddress1: z.string().min(1),
  shippingAddress2: z.string().optional(),

  couponId: z.string().optional(),
});

/* -------------------------------------------------------------------------- */
/*                              UPDATE STATUS                                 */
/* -------------------------------------------------------------------------- */

export const updateOrderStatusSchema = z.object({
  status: z.enum(OrderStatus),
});

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                     */
/* -------------------------------------------------------------------------- */

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
