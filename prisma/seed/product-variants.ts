import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedProductVariants(prisma: PrismaClient) {
  console.log("🌱 Seeding product variants...");

  const products = await prisma.product.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const productMap = Object.fromEntries(
    products.map((product) => [product.slug, product.id]),
  );

  const variants = [
    // CeraVe
    {
      productSlug: "cerave-hydrating-cleanser",
      sku: "CER-HYD-236",
      size: "236ml",
      price: 14.99,
      originalPrice: 18.99,
      discountPercent: 21,
      stock: 120,
      isDefault: true,
    },
    {
      productSlug: "cerave-hydrating-cleanser",
      sku: "CER-HYD-473",
      size: "473ml",
      price: 22.99,
      originalPrice: 27.99,
      discountPercent: 18,
      stock: 80,
      isDefault: false,
    },

    // The Ordinary
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      sku: "ORD-NIA-30",
      size: "30ml",
      price: 9.99,
      originalPrice: 12.99,
      discountPercent: 23,
      stock: 200,
      isDefault: true,
    },
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      sku: "ORD-NIA-60",
      size: "60ml",
      price: 16.99,
      originalPrice: 20.99,
      discountPercent: 19,
      stock: 90,
      isDefault: false,
    },

    // La Roche
    {
      productSlug: "la-roche-posay-effaclar-gel",
      sku: "LRP-EFF-200",
      size: "200ml",
      price: 16.99,
      originalPrice: 21.99,
      discountPercent: 23,
      stock: 85,
      isDefault: true,
    },

    // COSRX
    {
      productSlug: "cosrx-advanced-snail-96-essence",
      sku: "COS-SNA-100",
      size: "100ml",
      price: 18.99,
      originalPrice: 24.99,
      discountPercent: 24,
      stock: 70,
      isDefault: true,
    },

    // Maybelline
    {
      productSlug: "maybelline-sky-high-mascara",
      sku: "MAY-SKY-BLK",
      size: "Black",
      price: 13.99,
      originalPrice: 17.99,
      discountPercent: 22,
      stock: 110,
      isDefault: true,
    },

    // Huda
    {
      productSlug: "huda-beauty-easy-bake-powder",
      sku: "HUD-EBP-BANANA",
      size: "Banana Bread",
      price: 34.99,
      originalPrice: 42.99,
      discountPercent: 19,
      stock: 50,
      isDefault: true,
    },

    // Dior
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      sku: "DIOR-SAU-60",
      size: "60ml",
      price: 110,
      originalPrice: 130,
      discountPercent: 15,
      stock: 40,
      isDefault: true,
    },
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      sku: "DIOR-SAU-100",
      size: "100ml",
      price: 145,
      originalPrice: 170,
      discountPercent: 15,
      stock: 35,
      isDefault: false,
    },

    // Chanel
    {
      productSlug: "chanel-coco-mademoiselle",
      sku: "CHA-COCO-50",
      size: "50ml",
      price: 99.99,
      originalPrice: 124.99,
      discountPercent: 20,
      stock: 45,
      isDefault: true,
    },

    // YSL
    {
      productSlug: "ysl-libre-eau-de-parfum",
      sku: "YSL-LIB-50",
      size: "50ml",
      price: 94.99,
      originalPrice: 119.99,
      discountPercent: 21,
      stock: 60,
      isDefault: true,
    },

    // Dove
    {
      productSlug: "dove-deeply-nourishing-body-wash",
      sku: "DOV-BDW-500",
      size: "500ml",
      price: 8.99,
      originalPrice: 10.99,
      discountPercent: 18,
      stock: 150,
      isDefault: true,
    },
  ];

  for (const { productSlug, ...variant } of variants) {
    const productId = productMap[productSlug];

    if (!productId) {
      throw new Error(`Product '${productSlug}' not found.`);
    }

    await prisma.productVariant.upsert({
      where: {
        sku: variant.sku,
      },
      update: {
        ...variant,
        productId,
      },
      create: {
        ...variant,
        productId,
      },
    });
  }

  // Sync display fields from default variant
  const allProducts = await prisma.product.findMany({
    include: {
      variants: {
        where: {
          isDefault: true,
        },
      },
    },
  });

  for (const product of allProducts) {
    const defaultVariant = product.variants[0];

    if (!defaultVariant) continue;

    await prisma.product.update({
      where: {
        id: product.id,
      },
      data: {
        displayPrice: defaultVariant.price,
        displayOriginalPrice: defaultVariant.originalPrice,
        displayDiscountPercent: defaultVariant.discountPercent,
      },
    });
  }

  console.log(`✅ ${variants.length} product variants seeded.`);
}
