import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@/lib/generated/prisma/client";

const LOW_STOCK_THRESHOLD = 5;

const REVENUE_STATUSES: OrderStatus[] = [
  OrderStatus.PAID,
  OrderStatus.PROCESSING,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
];

export async function getDashboardStats() {
  const [
    totalUsers,
    totalOrders,
    pendingOrders,
    revenueAggregate,
    totalProducts,
    lowStockVariants,
    recentOrders,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: OrderStatus.PENDING } }),
    prisma.order.aggregate({
      where: { status: { in: REVENUE_STATUSES } },
      _sum: { total: true },
    }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.productVariant.count({
      where: { isActive: true, stock: { lte: LOW_STOCK_THRESHOLD } },
    }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        orderNumber: true,
        status: true,
        total: true,
        createdAt: true,
        user: { select: { firstName: true, lastName: true } },
      },
    }),
  ]);

  return {
    totalUsers,
    totalOrders,
    pendingOrders,
    totalRevenue: revenueAggregate._sum.total ?? 0,
    totalProducts,
    lowStockVariants,
    recentOrders,
  };
}
