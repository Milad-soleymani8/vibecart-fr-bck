import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedHeroBanners(prisma: PrismaClient) {
  console.log("🌱 Seeding hero banners...");

  const banners = [
    {
      key: "home-main",
      title: "Discover Your Beauty",
      subtitle: "Premium Beauty Collection",
      description:
        "Discover authentic skincare, cosmetics, fragrances and personal care from the world's leading brands.",

      desktopImage: "/images/banners/home-desktop.webp",
      mobileImage: "/images/banners/home-mobile.webp",

      buttonText: "Shop Now",
      buttonUrl: "/products",

      isActive: true,
      sortOrder: 1,

      startsAt: null,
      expiresAt: null,
    },
    {
      key: "summer-sale",
      title: "Summer Sale",
      subtitle: "Up to 40% OFF",
      description:
        "Limited-time offers on skincare, makeup and bath & body essentials.",

      desktopImage: "/images/banners/summer-desktop.webp",
      mobileImage: "/images/banners/summer-mobile.webp",

      buttonText: "Explore Deals",
      buttonUrl: "/deals",

      isActive: true,
      sortOrder: 2,

      startsAt: new Date("2026-06-01"),
      expiresAt: new Date("2026-08-31"),
    },
    {
      key: "fragrance",
      title: "Luxury Fragrances",
      subtitle: "Find Your Signature Scent",
      description:
        "Explore premium perfumes from Dior, Chanel, YSL, Tom Ford and more.",

      desktopImage: "/images/banners/fragrance-desktop.webp",
      mobileImage: "/images/banners/fragrance-mobile.webp",

      buttonText: "Shop Fragrances",
      buttonUrl: "/category/perfume",

      isActive: true,
      sortOrder: 3,

      startsAt: null,
      expiresAt: null,
    },
  ];

  for (const banner of banners) {
    await prisma.heroBanner.upsert({
      where: {
        key: banner.key,
      },
      update: banner,
      create: banner,
    });
  }

  console.log(`✅ ${banners.length} hero banners seeded.`);
}
