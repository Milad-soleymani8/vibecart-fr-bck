import { prisma } from "@/lib/prisma";
import type { UpdateProfileInput } from "@/lib/validations/profile";
import { AppError } from "@/lib/errors";

export async function updateProfile(userId: string, data: UpdateProfileInput) {
  const existing = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existing && existing.id !== userId) {
    throw new AppError("This email is already in use.", 409);
  }

  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      avatar: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
}
