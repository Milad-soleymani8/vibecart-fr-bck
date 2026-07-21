import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";
import type { UpdatePasswordInput } from "@/lib/validations/profile";

export async function changePassword(
  userId: string,
  data: UpdatePasswordInput,
) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new AppError("User not found.", 404);
  }

  const validPassword = await bcrypt.compare(
    data.currentPassword,
    user.password,
  );

  if (!validPassword) {
    throw new AppError("Current password is incorrect.", 400);
  }

  const hashedPassword = await bcrypt.hash(data.newPassword, 12);

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      password: hashedPassword,
    },
  });

  return {
    message: "Password updated successfully.",
  };
}
