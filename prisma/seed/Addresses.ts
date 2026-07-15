import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedAddresses(prisma: PrismaClient) {
  console.log("🌱 Seeding addresses...");

  const users = await prisma.user.findMany({
    where: {
      email: {
        in: ["john@example.com", "sarah@example.com", "emily@example.com"],
      },
    },
  });

  if (users.length < 3) {
    throw new Error("Required users not found.");
  }

  const addresses = [
    {
      userId: users[0].id,
      firstName: "John",
      lastName: "Brown",
      email: "john@example.com",
      phone: "+123456789",
      country: "United States",
      state: "California",
      city: "Los Angeles",
      zipCode: "90001",
      addressLine1: "123 Sunset Boulevard",
      addressLine2: "Apartment 5",
      isDefault: true,
    },
    {
      userId: users[1].id,
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah@example.com",
      phone: "+123456788",
      country: "United States",
      state: "New York",
      city: "New York",
      zipCode: "10001",
      addressLine1: "55 Madison Avenue",
      isDefault: true,
    },
    {
      userId: users[2].id,
      firstName: "Emily",
      lastName: "Johnson",
      email: "emily@example.com",
      phone: "+123456787",
      country: "United States",
      state: "Texas",
      city: "Austin",
      zipCode: "73301",
      addressLine1: "88 Congress Street",
      isDefault: true,
    },
  ];

  for (const address of addresses) {
    await prisma.address.create({
      data: address,
    });
  }

  console.log(`✅ ${addresses.length} addresses seeded.`);
}
