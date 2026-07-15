import { PrismaClient } from "../../lib/generated/prisma/client";

export async function seedTestimonials(prisma: PrismaClient) {
  console.log("🌱 Seeding testimonials...");

  const testimonials = [
    {
      key: "elmira-khakpoor",
      name: "Elmira Khakpoor",
      instagramId: "elmira_khakpoor",
      image: "/images/testimonials/elmira.webp",
      rating: 5,
      comment:
        "VIBECART has set a new standard in the fragrance market, offering scents that feel both luxurious and personal.",
      isActive: true,
      sortOrder: 1,
    },
    {
      key: "sarah-mitchell",
      name: "Sarah Mitchell",
      instagramId: "sarah.mitchell",
      image: "/images/testimonials/sarah.webp",
      rating: 5,
      comment:
        "The quality is unmatched. Every product feels like it was crafted just for me, and the packaging is stunning.",
      isActive: true,
      sortOrder: 2,
    },
    {
      key: "james-carter",
      name: "James Carter",
      instagramId: "jamescarter_",
      image: "/images/testimonials/james.webp",
      rating: 4,
      comment:
        "Great value for the quality you get. My skin has never felt better since switching to VIBECART products.",
      isActive: true,
      sortOrder: 3,
    },
    {
      key: "pariya-sharma",
      name: "Priya Sharma",
      instagramId: "pariya.sharma",
      image: "/images/testimonials/priya.webp",
      rating: 5,
      comment:
        "I'm obsessed with the fragrance collection. Compliments every single time I wear it out.",
      isActive: true,
      sortOrder: 4,
    },
    {
      key: "david-nguyen",
      name: "David Nguyen",
      instagramId: "davidnguyen",
      image: "/images/testimonials/david.webp",
      rating: 5,
      comment:
        "Cruelty-free and effective — exactly what I was looking for. VIBECART has earned a loyal customer in me.",
      isActive: true,
      sortOrder: 5,
    },
    {
      key: "olivia-bennett",
      name: "Olivia Bennett",
      instagramId: "olivia.bennett",
      image: "/images/testimonials/olivia.webp",
      rating: 4,
      comment:
        "Affordable luxury done right. The bath and body range smells incredible and lasts all day long.",
      isActive: true,
      sortOrder: 6,
    },
    {
      key: "marcus-lee",
      name: "Marcus Lee",
      instagramId: "marcus.lee",
      image: "/images/testimonials/marcus.webp",
      rating: 5,
      comment:
        "Gender neutral scents that actually smell amazing on everyone. VIBECART gets it right every time.",
      isActive: true,
      sortOrder: 7,
    },
    {
      key: "isabella-rossi",
      name: "Isabella Rossi",
      instagramId: "isabella.rossi",
      image: "/images/testimonials/isabella.webp",
      rating: 5,
      comment:
        "From the first spritz I was hooked. The customer service is just as wonderful as the products themselves.",
      isActive: true,
      sortOrder: 8,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.upsert({
      where: {
        key: testimonial.key,
      },
      update: testimonial,
      create: testimonial,
    });
  }

  console.log(`✅ ${testimonials.length} testimonials seeded.`);
}
