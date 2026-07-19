import { prisma } from "@/lib/prisma";

export async function getAddressById(id: string) {
  return prisma.address.findUnique({ where: { id } });
}
