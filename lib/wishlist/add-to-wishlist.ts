import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";
import { wishlistInclude } from "./wishlist-include";

export async function addToWishlist(userId: string, productId: string) {
  const product = await prisma.product.findUnique({ where: { id: productId } });

  if (!product) {
    throw new AppError("Product not found.", 404);
  }

  const existing = await prisma.wishlist.findUnique({
    where: { userId_productId: { userId, productId } },
  });

  if (existing) {
    throw new AppError("Product is already in your wishlist.", 409);
  }

  return prisma.wishlist.create({
    data: { userId, productId },
    include: wishlistInclude,
  });
}
