import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedBlogImages(prisma: PrismaClient) {
  console.log("🌱 Seeding blog images...");

  const blogImages = [
    {
      key: "summer-skincare",

      image: "/images/blog/summer-skincare.webp",
      alt: "Summer skincare essentials",
      link: "/blog/summer-skincare",

      isActive: true,
      sortOrder: 1,
    },
    {
      key: "fragrance-guide",

      image: "/images/blog/fragrance-guide.webp",
      alt: "Fragrance guide",
      link: "/blog/fragrance-guide",

      isActive: true,
      sortOrder: 2,
    },
    {
      key: "night-routine",

      image: "/images/blog/night-routine.webp",
      alt: "Night skincare routine",
      link: "/blog/night-routine",

      isActive: true,
      sortOrder: 3,
    },
    {
      key: "self-care",

      image: "/images/blog/self-care.webp",
      alt: "Self care tips",
      link: "/blog/self-care",

      isActive: true,
      sortOrder: 4,
    },
  ];

  for (const blogImage of blogImages) {
    await prisma.blogImage.upsert({
      where: {
        key: blogImage.key,
      },
      update: blogImage,
      create: blogImage,
    });
  }

  console.log(`✅ ${blogImages.length} blog images seeded.`);
}
