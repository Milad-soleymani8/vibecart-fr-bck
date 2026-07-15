import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedCategories(prisma: PrismaClient) {
  console.log("🌱 Seeding categories...");

  const categories = [
    {
      name: "Skincare",
      slug: "skincare",
      children: [
        "Cleansers",
        "Moisturizers",
        "Serums",
        "Toners",
        "Sunscreens",
        "Eye Care",
        "Face Masks",
        "Lip Care",
      ],
    },
    {
      name: "Makeup",
      slug: "makeup",
      children: ["Face", "Eyes", "Lips", "Brows", "Makeup Tools"],
    },
    {
      name: "Hair Care",
      slug: "hair-care",
      children: ["Shampoo", "Conditioner", "Hair Mask", "Hair Oil", "Styling"],
    },
    {
      name: "Fragrance",
      slug: "fragrance",
      children: ["Women", "Men", "Unisex"],
    },
    {
      name: "Bath & Body",
      slug: "bath-body",
      children: [
        "Body Wash",
        "Body Lotion",
        "Body Scrub",
        "Hand Care",
        "Foot Care",
      ],
    },
    {
      name: "Personal Care",
      slug: "personal-care",
      children: ["Deodorants", "Oral Care", "Feminine Care", "Shaving"],
    },
    {
      name: "Beauty Tools",
      slug: "beauty-tools",
      children: ["Brushes", "Sponges", "Facial Devices", "Mirrors"],
    },
    {
      name: "Gift Sets",
      slug: "gift-sets",
      children: [],
    },
  ];

  for (const category of categories) {
    const parent = await prisma.category.upsert({
      where: {
        slug: category.slug,
      },
      update: {
        name: category.name,
      },
      create: {
        name: category.name,
        slug: category.slug,
      },
    });

    for (const child of category.children) {
      const childSlug = `${category.slug}-${child
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/\s+/g, "-")}`;

      await prisma.category.upsert({
        where: {
          slug: childSlug,
        },
        update: {
          name: child,
          parentId: parent.id,
        },
        create: {
          name: child,
          slug: childSlug,
          parentId: parent.id,
        },
      });
    }
  }

  console.log("✅ Categories seeded.");
}
