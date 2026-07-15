import "dotenv/config";
import { prisma } from "../lib/prisma";

import { seedBrands } from "./seed/brands";
import { seedCategories } from "./seed/categories";
import { seedUsers } from "./seed/users";
import { seedProductVariants } from "./seed/product-variants";
import { seedProducts } from "./seed/products";
import { seedProductImages } from "./seed/product-images";
import { seedReviews } from "./seed/reviews";
import { seedCoupons } from "./seed/coupons";
import { seedHeroBanners } from "./seed/hero-banners";
import { seedTestimonials } from "./seed/testimonial";
import { seedCrazyDeals } from "./seed/crazy-deals";
import { seedSpecialCombos } from "./seed/special-combos";
import { seedBlogImages } from "./seed/blog-images";
import { seedWishlists } from "./seed/wishlists";
import { seedProductFaqs } from "./seed/product-faqs";
import { seedSiteSettings } from "./seed/site-settings";
import { seedAddresses } from "./seed/Addresses";
import { seedOrders } from "./seed/orders";
import { seedCarts } from "./seed/carts";

async function main() {
  console.log("🌱 Starting seed...");

  await seedBrands(prisma);
  await seedCategories(prisma);
  await seedUsers(prisma);
  await seedProducts(prisma);
  await seedProductVariants(prisma);
  await seedProductImages(prisma);
  await seedReviews(prisma);
  await seedCoupons(prisma);
  await seedHeroBanners(prisma);
  await seedTestimonials(prisma);
  await seedCrazyDeals(prisma);
  await seedSpecialCombos(prisma);
  await seedBlogImages(prisma);
  await seedWishlists(prisma);
  await seedProductFaqs(prisma);
  await seedSiteSettings(prisma);
  await seedAddresses(prisma);
  await seedCarts(prisma);
  await seedOrders(prisma);
  console.log("✅ Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
