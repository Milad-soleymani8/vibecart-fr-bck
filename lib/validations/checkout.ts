import { z } from "zod";

export const checkoutSchema = z.object({
  paymentMethod: z.enum(["COD", "ONLINE"]),

  shippingFirstName: z.string().trim().min(1),
  shippingLastName: z.string().trim().min(1),

  shippingEmail: z.string().trim().email(),

  shippingPhone: z.string().trim().min(1),

  shippingCountry: z.string().trim().min(1),
  shippingState: z.string().trim().min(1),
  shippingCity: z.string().trim().min(1),
  shippingZipCode: z.string().trim().min(1),

  shippingAddress1: z.string().trim().min(1),
  shippingAddress2: z.string().trim().optional(),

  couponCode: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || undefined),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
