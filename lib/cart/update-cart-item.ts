import type { PrismaDb } from "@/lib/prisma-db";
import { AppError } from "@/lib/errors";

export async function updateCartItem(
  db: PrismaDb,
  cartId: string,
  itemId: string,
  quantity: number,
) {
  const item = await db.cartItem.findFirst({
    where: { id: itemId, cartId },
    include: { variant: true },
  });

  if (!item) {
    throw new AppError("Cart item not found.", 404);
  }

  if (item.variant.stock < quantity) {
    throw new AppError(`Only ${item.variant.stock} item(s) available.`, 409);
  }

  return db.cartItem.update({
    where: { id: item.id },
    data: { quantity },
  });
}
