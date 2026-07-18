import type { Prisma, PrismaClient } from "@/lib/generated/prisma/client";

export type PrismaDb = PrismaClient | Prisma.TransactionClient;
