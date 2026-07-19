import { z } from "zod";

import { Role } from "@/lib/generated/prisma/client";

export const updateUserSchema = z.object({
  role: z.enum(Role).optional(),
  isActive: z.boolean().optional(),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;
