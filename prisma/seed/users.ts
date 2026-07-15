import { PrismaClient, Role } from "../../lib/generated/prisma/client";
import bcrypt from "bcryptjs";

export async function seedUsers(prisma: PrismaClient) {
  console.log("🌱 Seeding users...");

  const users = [
    {
      firstName: "Admin",
      lastName: "User",
      email: "admin@vibecart.com",
      password: "admin123",
      role: Role.ADMIN,
    },
    {
      firstName: "Emily",
      lastName: "Johnson",
      email: "emily@example.com",
      password: "password123",
      role: Role.CUSTOMER,
    },
    {
      firstName: "John",
      lastName: "Brown",
      email: "john@example.com",
      password: "password123",
      role: Role.CUSTOMER,
    },
    {
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah@example.com",
      password: "password123",
      role: Role.CUSTOMER,
    },
  ];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 12);

    await prisma.user.upsert({
      where: {
        email: user.email,
      },
      update: {
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      create: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        password: hashedPassword,
        role: user.role,
      },
    });
  }

  console.log(`✅ ${users.length} users seeded.`);
}
