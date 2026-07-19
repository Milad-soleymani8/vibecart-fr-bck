import { prisma } from "@/lib/prisma";
import type { UpdateUserInput } from "@/lib/validations/user";
import { AppError } from "@/lib/errors";

export async function updateUser(
  currentAdminId: string,
  targetUserId: string,
  data: UpdateUserInput,
) {
  if (currentAdminId === targetUserId) {
    if (data.isActive === false) {
      throw new AppError("You cannot deactivate your own account.", 400);
    }

    if (data.role && data.role !== "ADMIN") {
      throw new AppError("You cannot change your own role.", 400);
    }
  }

  return prisma.user.update({
    where: { id: targetUserId },
    data,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
}
