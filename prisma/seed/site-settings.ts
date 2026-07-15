import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedSiteSettings(prisma: PrismaClient) {
  console.log("🌱 Seeding site settings...");

  const settings = [
    {
      key: "site_name",
      value: "VibeCart",
      description: "Website name",
    },
    {
      key: "site_description",
      value:
        "Premium skincare, cosmetics, fragrances and personal care products.",
      description: "Default website description",
    },
    {
      key: "support_email",
      value: "support@vibecart.com",
      description: "Customer support email",
    },
    {
      key: "support_phone",
      value: "+1 800 123 4567",
      description: "Customer support phone number",
    },
    {
      key: "business_address",
      value: "New York, United States",
      description: "Business address",
    },
    {
      key: "currency",
      value: "USD",
      description: "Default currency",
    },
    {
      key: "shipping_fee",
      value: "8.99",
      description: "Standard shipping fee",
    },
    {
      key: "free_shipping_threshold",
      value: "99",
      description: "Minimum order amount for free shipping",
    },
    {
      key: "instagram_url",
      value: "https://instagram.com/vibecart",
      description: "Instagram profile",
    },
    {
      key: "facebook_url",
      value: "https://facebook.com/vibecart",
      description: "Facebook page",
    },
    {
      key: "tiktok_url",
      value: "https://tiktok.com/@vibecart",
      description: "TikTok profile",
    },
    {
      key: "youtube_url",
      value: "https://youtube.com/@vibecart",
      description: "YouTube channel",
    },
    {
      key: "copyright",
      value: "© 2026 VibeCart. All rights reserved.",
      description: "Footer copyright text",
    },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: {
        key: setting.key,
      },
      update: setting,
      create: setting,
    });
  }

  console.log(`✅ ${settings.length} site settings seeded.`);
}
