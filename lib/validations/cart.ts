import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                               ADD TO CART                                  */
/* -------------------------------------------------------------------------- */

export const addToCartSchema = z.object({
  variantId: z.string(),

  quantity: z.number().int().min(1).default(1),
});

/* -------------------------------------------------------------------------- */
/*                           UPDATE CART ITEM                                 */
/* -------------------------------------------------------------------------- */

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1, "Quantity must be at least 1."),
});

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                    */
/* -------------------------------------------------------------------------- */

export type AddToCartInput = z.infer<typeof addToCartSchema>;

export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
