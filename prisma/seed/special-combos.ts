import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedSpecialCombos(prisma: PrismaClient) {
  console.log("🌱 Seeding special combos...");

  const combos = [
    {
      key: "skincare-routine",

      title: "Complete Skincare Routine",
      description:
        "Cleanser, serum and moisturizer perfectly paired for your daily skincare routine.",

      image: "/images/special-combos/skincare-routine.webp",

      buttonText: "Shop Bundle",
      buttonUrl: "/collections/skincare-routine",

      isActive: true,
      sortOrder: 1,
    },

    {
      key: "fragrance-duo",

      title: "Fragrance Duo Collection",
      description:
        "Discover two iconic fragrances together at an exclusive bundle price.",

      image: "/images/special-combos/fragrance-duo.webp",

      buttonText: "Explore Bundle",
      buttonUrl: "/collections/fragrance-duo",

      isActive: true,
      sortOrder: 2,
    },

    {
      key: "bath-body-set",

      title: "Bath & Body Essentials",
      description:
        "Everything you need for a refreshing daily self-care routine.",

      image: "/images/special-combos/bath-body.webp",

      buttonText: "View Collection",
      buttonUrl: "/collections/bath-body",

      isActive: true,
      sortOrder: 3,
    },
  ];

  for (const combo of combos) {
    await prisma.specialCombo.upsert({
      where: {
        key: combo.key,
      },
      update: combo,
      create: combo,
    });
  }

  console.log(`✅ ${combos.length} special combos seeded.`);
}
