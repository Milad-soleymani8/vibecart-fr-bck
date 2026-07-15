import { Gender, PrismaClient } from "../../lib/generated/prisma/client";

export async function seedProducts(prisma: PrismaClient) {
  console.log("🌱 Seeding products...");

  const [
    cerave,
    laRoche,
    ordinary,
    maybelline,
    huda,
    dior,
    chanel,
    ysl,
    dove,
    cosrx,
  ] = await Promise.all([
    prisma.brand.findUnique({ where: { slug: "cerave" } }),
    prisma.brand.findUnique({ where: { slug: "la-roche-posay" } }),
    prisma.brand.findUnique({ where: { slug: "the-ordinary" } }),
    prisma.brand.findUnique({ where: { slug: "maybelline" } }),
    prisma.brand.findUnique({ where: { slug: "huda-beauty" } }),
    prisma.brand.findUnique({ where: { slug: "dior" } }),
    prisma.brand.findUnique({ where: { slug: "chanel" } }),
    prisma.brand.findUnique({ where: { slug: "yves-saint-laurent" } }),
    prisma.brand.findUnique({ where: { slug: "dove" } }),
    prisma.brand.findUnique({ where: { slug: "cosrx" } }),
  ]);

  const [skincare, makeup, fragrance, bathBody] = await Promise.all([
    prisma.category.findUnique({ where: { slug: "skincare" } }),
    prisma.category.findUnique({ where: { slug: "makeup" } }),
    prisma.category.findUnique({ where: { slug: "fragrance" } }),
    prisma.category.findUnique({ where: { slug: "bath-body" } }),
  ]);

  if (
    !cerave ||
    !laRoche ||
    !ordinary ||
    !maybelline ||
    !huda ||
    !dior ||
    !chanel ||
    !ysl ||
    !dove ||
    !cosrx ||
    !skincare ||
    !makeup ||
    !fragrance ||
    !bathBody
  ) {
    throw new Error("Required brands or categories not found.");
  }

  const products = [
    {
      title: "CeraVe Hydrating Cleanser",
      slug: "cerave-hydrating-cleanser",
      shortDescription: "Gentle hydrating facial cleanser.",
      description:
        "Dermatologist-developed cleanser with ceramides and hyaluronic acid.",
      ingredients: "Ceramides, Hyaluronic Acid, Glycerin",
      benefits: "Hydrates and restores skin barrier.",
      gender: Gender.UNISEX,
      isFeatured: true,
      isBestSeller: true,
      brandId: cerave.id,
      categoryId: skincare.id,
    },

    {
      title: "La Roche-Posay Effaclar Purifying Gel",
      slug: "la-roche-posay-effaclar-gel",
      shortDescription: "Foaming cleanser for oily skin.",
      description: "Purifies skin while respecting its natural balance.",
      ingredients: "Zinc PCA, Thermal Water",
      benefits: "Controls oil and cleans pores.",
      gender: Gender.UNISEX,
      isFeatured: true,
      brandId: laRoche.id,
      categoryId: skincare.id,
    },

    {
      title: "The Ordinary Niacinamide 10% + Zinc 1%",
      slug: "the-ordinary-niacinamide-10-zinc-1",
      shortDescription: "Oil balancing serum.",
      description:
        "High-strength vitamin serum for blemishes and uneven texture.",
      ingredients: "Niacinamide, Zinc PCA",
      benefits: "Reduces oiliness and minimizes pores.",
      gender: Gender.UNISEX,
      isFeatured: true,
      brandId: ordinary.id,
      categoryId: skincare.id,
    },

    {
      title: "COSRX Advanced Snail 96 Essence",
      slug: "cosrx-advanced-snail-96-essence",
      shortDescription: "Repairing essence with snail mucin.",
      description: "Deeply hydrates and improves damaged skin.",
      ingredients: "Snail Secretion Filtrate",
      benefits: "Repairs, hydrates and brightens.",
      gender: Gender.UNISEX,
      brandId: cosrx.id,
      categoryId: skincare.id,
    },

    {
      title: "Maybelline Sky High Mascara",
      slug: "maybelline-sky-high-mascara",
      shortDescription: "Lengthening mascara.",
      description: "Provides dramatic length and lightweight volume.",
      ingredients: "Bamboo Extract",
      benefits: "Long lashes without clumping.",
      gender: Gender.WOMEN,
      isBestSeller: true,
      brandId: maybelline.id,
      categoryId: makeup.id,
    },

    {
      title: "Huda Beauty Easy Bake Powder",
      slug: "huda-beauty-easy-bake-powder",
      shortDescription: "Loose setting powder.",
      description: "Silky powder that blurs pores and locks makeup.",
      ingredients: "Silica",
      benefits: "Smooth matte finish.",
      gender: Gender.WOMEN,
      isFeatured: true,
      brandId: huda.id,
      categoryId: makeup.id,
    },

    {
      title: "Dior Sauvage Eau de Parfum",
      slug: "dior-sauvage-eau-de-parfum",
      shortDescription: "Fresh woody men's fragrance.",
      description: "Iconic fragrance with bergamot and amber notes.",
      ingredients: "Bergamot, Pepper, Amber",
      benefits: "Long-lasting premium scent.",
      gender: Gender.MEN,
      isBestSeller: true,
      brandId: dior.id,
      categoryId: fragrance.id,
    },

    {
      title: "Chanel Coco Mademoiselle",
      slug: "chanel-coco-mademoiselle",
      shortDescription: "Elegant women's fragrance.",
      description: "Fresh oriental fragrance with citrus and patchouli.",
      ingredients: "Orange, Rose, Patchouli",
      benefits: "Elegant and long-lasting.",
      gender: Gender.WOMEN,
      brandId: chanel.id,
      categoryId: fragrance.id,
    },

    {
      title: "YSL Libre Eau de Parfum",
      slug: "ysl-libre-eau-de-parfum",
      shortDescription: "Bold floral fragrance.",
      description: "Modern perfume with lavender and orange blossom.",
      ingredients: "Lavender, Orange Blossom, Vanilla",
      benefits: "Luxurious signature scent.",
      gender: Gender.WOMEN,
      isFeatured: true,
      brandId: ysl.id,
      categoryId: fragrance.id,
    },

    {
      title: "Dove Deeply Nourishing Body Wash",
      slug: "dove-deeply-nourishing-body-wash",
      shortDescription: "Moisturizing body cleanser.",
      description: "Creamy body wash that nourishes dry skin.",
      ingredients: "Moisture Renew Blend",
      benefits: "Leaves skin soft and smooth.",
      gender: Gender.UNISEX,
      brandId: dove.id,
      categoryId: bathBody.id,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },
      update: product,
      create: product,
    });
  }

  console.log(`✅ ${products.length} products seeded.`);
}
