import { prisma } from "@/lib/prisma";

export async function deleteAddress(id: string) {
  return prisma.address.delete({ where: { id } });
}
