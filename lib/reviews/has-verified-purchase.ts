import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@/lib/generated/prisma/client";

export async function hasVerifiedPurchase(userId: string, productId: string) {
  const count = await prisma.orderItem.count({
    where: {
      order: {
        userId,
        status: { not: OrderStatus.CANCELLED },
      },
      variant: { productId },
    },
  });

  return count > 0;
}
