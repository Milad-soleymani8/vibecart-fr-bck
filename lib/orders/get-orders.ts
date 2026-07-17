import { prisma } from "@/lib/prisma";

import { orderInclude } from "./order-include";

export async function getOrders(userId: string) {
  return prisma.order.findMany({
    where: {
      userId,
    },

    include: orderInclude,

    orderBy: {
      createdAt: "desc",
    },
  });
}