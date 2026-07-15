import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedProductImages(prisma: PrismaClient) {
  console.log("🌱 Seeding product images...");

  const products = await prisma.product.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const productMap = Object.fromEntries(
    products.map((product) => [product.slug, product.id]),
  );

  const images = [
    // CeraVe
    {
      productSlug: "cerave-hydrating-cleanser",
      image: "/images/products/cerave-hydrating-cleanser/1.webp",
      alt: "CeraVe Hydrating Cleanser Front",
      sortOrder: 1,
    },
    {
      productSlug: "cerave-hydrating-cleanser",
      image: "/images/products/cerave-hydrating-cleanser/2.webp",
      alt: "CeraVe Hydrating Cleanser Back",
      sortOrder: 2,
    },
    {
      productSlug: "cerave-hydrating-cleanser",
      image: "/images/products/cerave-hydrating-cleanser/3.webp",
      alt: "CeraVe Hydrating Cleanser Side",
      sortOrder: 3,
    },

    // La Roche-Posay
    {
      productSlug: "la-roche-posay-effaclar-gel",
      image: "/images/products/la-roche-posay-effaclar-gel/1.webp",
      alt: "La Roche-Posay Effaclar Gel",
      sortOrder: 1,
    },

    // The Ordinary
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      image: "/images/products/the-ordinary-niacinamide/1.webp",
      alt: "The Ordinary Niacinamide Front",
      sortOrder: 1,
    },
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      image: "/images/products/the-ordinary-niacinamide/2.webp",
      alt: "The Ordinary Niacinamide Back",
      sortOrder: 2,
    },
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      image: "/images/products/the-ordinary-niacinamide/3.webp",
      alt: "The Ordinary Niacinamide Bottle",
      sortOrder: 3,
    },

    // COSRX
    {
      productSlug: "cosrx-advanced-snail-96-essence",
      image: "/images/products/cosrx-advanced-snail-96-essence/1.webp",
      alt: "COSRX Advanced Snail 96 Essence",
      sortOrder: 1,
    },

    // Maybelline
    {
      productSlug: "maybelline-sky-high-mascara",
      image: "/images/products/maybelline-sky-high-mascara/1.webp",
      alt: "Maybelline Sky High Mascara",
      sortOrder: 1,
    },

    // Huda Beauty
    {
      productSlug: "huda-beauty-easy-bake-powder",
      image: "/images/products/huda-beauty-easy-bake-powder/1.webp",
      alt: "Huda Beauty Easy Bake Powder",
      sortOrder: 1,
    },

    // Dior
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      image: "/images/products/dior-sauvage/1.webp",
      alt: "Dior Sauvage Front",
      sortOrder: 1,
    },
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      image: "/images/products/dior-sauvage/2.webp",
      alt: "Dior Sauvage Bottle",
      sortOrder: 2,
    },
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      image: "/images/products/dior-sauvage/3.webp",
      alt: "Dior Sauvage Packaging",
      sortOrder: 3,
    },

    // Chanel
    {
      productSlug: "chanel-coco-mademoiselle",
      image: "/images/products/chanel-coco-mademoiselle/1.webp",
      alt: "Chanel Coco Mademoiselle",
      sortOrder: 1,
    },

    // YSL
    {
      productSlug: "ysl-libre-eau-de-parfum",
      image: "/images/products/ysl-libre-eau-de-parfum/1.webp",
      alt: "YSL Libre Eau de Parfum",
      sortOrder: 1,
    },

    // Dove
    {
      productSlug: "dove-deeply-nourishing-body-wash",
      image: "/images/products/dove-deeply-nourishing-body-wash/1.webp",
      alt: "Dove Deeply Nourishing Body Wash",
      sortOrder: 1,
    },
  ];

  for (const { productSlug, ...image } of images) {
    const productId = productMap[productSlug];

    if (!productId) {
      throw new Error(`Product '${productSlug}' not found.`);
    }

    await prisma.productImage.upsert({
      where: {
        productId_image: {
          productId,
          image: image.image,
        },
      },
      update: {
        alt: image.alt,
        sortOrder: image.sortOrder,
      },
      create: {
        ...image,
        productId,
      },
    });
  }

  console.log(`✅ ${images.length} product images seeded.`);
}
