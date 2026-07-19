import { prisma } from "@/lib/prisma";
import type { UpdateAddressInput } from "@/lib/validations/address";

export async function updateAddress(
  userId: string,
  id: string,
  data: UpdateAddressInput,
) {
  return prisma.$transaction(async (tx) => {
    if (data.isDefault) {
      await tx.address.updateMany({
        where: { userId, isDefault: true, NOT: { id } },
        data: { isDefault: false },
      });
    }

    return tx.address.update({ where: { id }, data });
  });
}
