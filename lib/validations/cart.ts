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
  quantity: z.number().int().min(1),
});

/* -------------------------------------------------------------------------- */
/*                           REMOVE CART ITEM                                 */
/* -------------------------------------------------------------------------- */

export const removeCartItemSchema = z.object({
  cartItemId: z.string(),
});

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                    */
/* -------------------------------------------------------------------------- */

export type AddToCartInput = z.infer<typeof addToCartSchema>;

export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;

export type RemoveCartItemInput = z.infer<typeof removeCartItemSchema>;
