import { prisma } from "@/lib/prisma";
import { wishlistInclude } from "./wishlist-include";

export async function getWishlist(userId: string) {
  return prisma.wishlist.findMany({
    where: { userId },
    include: wishlistInclude,
    orderBy: { createdAt: "desc" },
  });
}
