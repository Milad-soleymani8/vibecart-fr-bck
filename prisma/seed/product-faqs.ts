import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedProductFaqs(prisma: PrismaClient) {
  console.log("🌱 Seeding product FAQs...");

  const products = await prisma.product.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const productMap = new Map(products.map((p) => [p.slug, p.id]));

  const faqs = [
    {
      productSlug: "cerave-hydrating-cleanser",
      question: "Is this product suitable for sensitive skin?",
      answer:
        "Yes. It is fragrance-free, non-comedogenic, and developed with dermatologists for sensitive skin.",
      sortOrder: 1,
    },
    {
      productSlug: "cerave-hydrating-cleanser",
      question: "Can I use it every day?",
      answer: "Yes. It is gentle enough for both morning and evening use.",
      sortOrder: 2,
    },

    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      question: "Can I use this with Vitamin C?",
      answer:
        "It is generally recommended to use them at different times of the day to avoid possible irritation.",
      sortOrder: 1,
    },
    {
      productSlug: "the-ordinary-niacinamide-10-zinc-1",
      question: "Which skin types is it suitable for?",
      answer: "It is suitable for oily, combination, and acne-prone skin.",
      sortOrder: 2,
    },

    {
      productSlug: "dior-sauvage-eau-de-parfum",
      question: "How long does the fragrance last?",
      answer:
        "Typically between 8 and 10 hours, depending on skin type and environment.",
      sortOrder: 1,
    },
    {
      productSlug: "dior-sauvage-eau-de-parfum",
      question: "Is it suitable for daily wear?",
      answer:
        "Yes. It is versatile enough for both everyday use and special occasions.",
      sortOrder: 2,
    },
  ];

  let count = 0;

  for (const faq of faqs) {
    const productId = productMap.get(faq.productSlug);

    if (!productId) {
      console.warn(`⚠️ Product not found: ${faq.productSlug}`);
      continue;
    }

    await prisma.productFaq.upsert({
      where: {
        productId_question: {
          productId,
          question: faq.question,
        },
      },
      update: {
        answer: faq.answer,
        sortOrder: faq.sortOrder,
      },
      create: {
        question: faq.question,
        answer: faq.answer,
        sortOrder: faq.sortOrder,
        productId,
      },
    });

    count++;
  }

  console.log(`✅ ${count} product FAQs seeded.`);
}
