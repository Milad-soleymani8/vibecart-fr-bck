import { prisma } from "@/lib/prisma";
import type { AddressInput } from "@/lib/validations/address";

export async function createAddress(userId: string, data: AddressInput) {
  return prisma.$transaction(async (tx) => {
    if (data.isDefault) {
      await tx.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return tx.address.create({
      data: { ...data, userId },
    });
  });
}
