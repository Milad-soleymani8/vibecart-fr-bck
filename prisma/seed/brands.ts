import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedBrands(prisma: PrismaClient) {
  console.log("🌱 Seeding brands...");

  const brands = [
    // Skincare
    { name: "CeraVe", slug: "cerave", logo: "/images/brands/cerave.png" },
    {
      name: "La Roche-Posay",
      slug: "la-roche-posay",
      logo: "/images/brands/la-roche-posay.png",
    },
    {
      name: "The Ordinary",
      slug: "the-ordinary",
      logo: "/images/brands/the-ordinary.png",
    },
    { name: "Cetaphil", slug: "cetaphil", logo: "/images/brands/cetaphil.png" },
    { name: "Bioderma", slug: "bioderma", logo: "/images/brands/bioderma.png" },
    { name: "Avène", slug: "avene", logo: "/images/brands/avene.png" },
    { name: "Eucerin", slug: "eucerin", logo: "/images/brands/eucerin.png" },
    {
      name: "Neutrogena",
      slug: "neutrogena",
      logo: "/images/brands/neutrogena.png",
    },
    { name: "COSRX", slug: "cosrx", logo: "/images/brands/cosrx.png" },
    {
      name: "Paula's Choice",
      slug: "paulas-choice",
      logo: "/images/brands/paulas-choice.png",
    },

    // Cosmetics
    {
      name: "L'Oréal Paris",
      slug: "loreal-paris",
      logo: "/images/brands/loreal-paris.png",
    },
    {
      name: "Maybelline",
      slug: "maybelline",
      logo: "/images/brands/maybelline.png",
    },
    {
      name: "MAC Cosmetics",
      slug: "mac-cosmetics",
      logo: "/images/brands/mac-cosmetics.png",
    },
    {
      name: "Huda Beauty",
      slug: "huda-beauty",
      logo: "/images/brands/huda-beauty.png",
    },
    {
      name: "Rare Beauty",
      slug: "rare-beauty",
      logo: "/images/brands/rare-beauty.png",
    },
    {
      name: "Fenty Beauty",
      slug: "fenty-beauty",
      logo: "/images/brands/fenty-beauty.png",
    },
    {
      name: "Charlotte Tilbury",
      slug: "charlotte-tilbury",
      logo: "/images/brands/charlotte-tilbury.png",
    },
    { name: "NARS", slug: "nars", logo: "/images/brands/nars.png" },
    {
      name: "NYX Professional Makeup",
      slug: "nyx-professional-makeup",
      logo: "/images/brands/nyx.png",
    },
    {
      name: "e.l.f. Cosmetics",
      slug: "elf-cosmetics",
      logo: "/images/brands/elf-cosmetics.png",
    },

    // Bath & Body / Personal Care
    {
      name: "Bath & Body Works",
      slug: "bath-body-works",
      logo: "/images/brands/bath-body-works.png",
    },
    { name: "Dove", slug: "dove", logo: "/images/brands/dove.png" },
    { name: "Nivea", slug: "nivea", logo: "/images/brands/nivea.png" },
    {
      name: "The Body Shop",
      slug: "the-body-shop",
      logo: "/images/brands/the-body-shop.png",
    },
    { name: "Aveeno", slug: "aveeno", logo: "/images/brands/aveeno.png" },

    // Fragrance
    { name: "Dior", slug: "dior", logo: "/images/brands/dior.png" },
    { name: "Chanel", slug: "chanel", logo: "/images/brands/chanel.png" },
    { name: "Gucci", slug: "gucci", logo: "/images/brands/gucci.png" },
    {
      name: "Yves Saint Laurent",
      slug: "yves-saint-laurent",
      logo: "/images/brands/yves-saint-laurent.png",
    },
    {
      name: "Giorgio Armani",
      slug: "giorgio-armani",
      logo: "/images/brands/giorgio-armani.png",
    },
    { name: "Versace", slug: "versace", logo: "/images/brands/versace.png" },
    { name: "Lancôme", slug: "lancome", logo: "/images/brands/lancome.png" },
    { name: "Burberry", slug: "burberry", logo: "/images/brands/burberry.png" },
    {
      name: "Calvin Klein",
      slug: "calvin-klein",
      logo: "/images/brands/calvin-klein.png",
    },
    { name: "Tom Ford", slug: "tom-ford", logo: "/images/brands/tom-ford.png" },
  ];

  for (const brand of brands) {
    await prisma.brand.upsert({
      where: {
        slug: brand.slug,
      },
      update: brand,
      create: brand,
    });
  }

  console.log(`✅ ${brands.length} brands seeded.`);
}
