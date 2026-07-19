import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";

export async function removeFromWishlist(userId: string, productId: string) {
  const existing = await prisma.wishlist.findUnique({
    where: { userId_productId: { userId, productId } },
  });

  if (!existing) {
    throw new AppError("Product is not in your wishlist.", 404);
  }

  return prisma.wishlist.delete({ where: { id: existing.id } });
}
