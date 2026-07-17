import { prisma } from "@/lib/prisma";

import { orderInclude } from "./order-include";

export async function getOrder(id: string) {
  return prisma.order.findUnique({
    where: {
      id,
    },

    include: orderInclude,
  });
}