import {
  PrismaClient,
  OrderStatus,
  PaymentMethod,
} from "../../lib/generated/prisma/client";

export async function seedOrders(prisma: PrismaClient) {
  console.log("🌱 Seeding orders...");

  const users = await prisma.user.findMany({
    where: {
      email: {
        in: ["john@example.com", "sarah@example.com", "emily@example.com"],
      },
    },
  });

  const variants = await prisma.productVariant.findMany({
    take: 6,
    orderBy: {
      createdAt: "asc",
    },
    include: {
      product: true,
    },
  });

  if (users.length < 3 || variants.length < 6) {
    throw new Error("Users or variants missing.");
  }

  const orders = [
    {
      userId: users[0].id,
      orderNumber: "VC-10001",
      status: OrderStatus.DELIVERED,
      paymentMethod: PaymentMethod.ONLINE,
      variants: variants.slice(0, 2),
    },
    {
      userId: users[1].id,
      orderNumber: "VC-10002",
      status: OrderStatus.SHIPPED,
      paymentMethod: PaymentMethod.COD,
      variants: variants.slice(2, 4),
    },
    {
      userId: users[2].id,
      orderNumber: "VC-10003",
      status: OrderStatus.PROCESSING,
      paymentMethod: PaymentMethod.ONLINE,
      variants: variants.slice(4, 6),
    },
  ];

  for (const orderData of orders) {
    const subtotal = orderData.variants.reduce(
      (sum, variant) => sum + variant.price,
      0,
    );

    await prisma.order.upsert({
      where: {
        orderNumber: orderData.orderNumber,
      },
      update: {},
      create: {
        userId: orderData.userId,
        orderNumber: orderData.orderNumber,

        status: orderData.status,
        paymentMethod: orderData.paymentMethod,

        subtotal,
        discount: 0,
        shippingCost: 0,
        total: subtotal,

        shippingFirstName: "Test",
        shippingLastName: "Customer",
        shippingEmail: "customer@test.com",
        shippingPhone: "+123456789",

        shippingCountry: "United States",
        shippingState: "California",
        shippingCity: "Los Angeles",
        shippingZipCode: "90001",

        shippingAddress1: "Test Address",

        items: {
          create: orderData.variants.map((variant) => ({
            quantity: 1,
            unitPrice: variant.price,
            totalPrice: variant.price,

            productTitle: variant.product.title,
            variantName: variant.size,

            variantId: variant.id,
          })),
        },
      },
    });
  }

  console.log(`✅ ${orders.length} orders seeded.`);
}
