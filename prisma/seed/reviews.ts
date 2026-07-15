import { PrismaClient, ReviewStatus } from "../../lib/generated/prisma/client";

export async function seedReviews(prisma: PrismaClient) {
  console.log("🌱 Seeding reviews...");

  const john = await prisma.user.findUnique({
    where: { email: "john@example.com" },
  });

  const sarah = await prisma.user.findUnique({
    where: { email: "sarah@example.com" },
  });

  const emily = await prisma.user.findUnique({
    where: { email: "emily@example.com" },
  });

  const cerave = await prisma.product.findUnique({
    where: { slug: "cerave-hydrating-cleanser" },
  });

  const ordinary = await prisma.product.findUnique({
    where: { slug: "the-ordinary-niacinamide-10-zinc-1" },
  });

  const dior = await prisma.product.findUnique({
    where: { slug: "dior-sauvage-eau-de-parfum" },
  });

  if (!john || !sarah || !emily || !cerave || !ordinary || !dior) {
    throw new Error("Users or Products not found.");
  }

  const reviews = [
    {
      rating: 5,
      title: "Perfect daily cleanser",
      comment:
        "Very gentle, hydrating and doesn't leave my skin feeling tight.",
      verified: true,
      status: ReviewStatus.APPROVED,
      userId: john.id,
      productId: cerave.id,
    },
    {
      rating: 4,
      title: "Great serum",
      comment: "Helped reduce oiliness after a few weeks of consistent use.",
      verified: true,
      status: ReviewStatus.APPROVED,
      userId: sarah.id,
      productId: ordinary.id,
    },
    {
      rating: 5,
      title: "Amazing fragrance",
      comment:
        "Long-lasting scent with excellent projection. Worth every penny.",
      verified: false,
      status: ReviewStatus.PENDING,
      userId: emily.id,
      productId: dior.id,
    },
  ];

  for (const review of reviews) {
    await prisma.review.upsert({
      where: {
        userId_productId: {
          userId: review.userId,
          productId: review.productId,
        },
      },
      update: review,
      create: review,
    });
  }

  console.log(`✅ ${reviews.length} reviews seeded.`);
}
