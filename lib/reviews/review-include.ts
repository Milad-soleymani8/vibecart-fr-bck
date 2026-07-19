import type { Prisma } from "@/lib/generated/prisma/client";

export const reviewInclude = {
  user: {
    select: { id: true, firstName: true, lastName: true, avatar: true },
  },
} satisfies Prisma.ReviewInclude;

export type ReviewWithRelations = Prisma.ReviewGetPayload<{
  include: typeof reviewInclude;
}>;
