import type { PrismaDb } from "@/lib/prisma-db";
import { AppError } from "@/lib/errors";

export async function removeCartItem(
  db: PrismaDb,
  cartId: string,
  itemId: string,
) {
  const item = await db.cartItem.findFirst({
    where: { id: itemId, cartId },
  });

  if (!item) {
    throw new AppError("Cart item not found.", 404);
  }

  return db.cartItem.delete({ where: { id: item.id } });
}
