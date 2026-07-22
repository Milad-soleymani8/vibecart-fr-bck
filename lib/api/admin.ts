import { apiFetch } from "./client";

export interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  totalProducts: number;
  lowStockVariants: number;
  recentOrders: {
    id: string;
    orderNumber: string;
    status: string;
    total: number;
    createdAt: string;
    user: { firstName: string; lastName: string };
  }[];
}

export function getDashboardStats() {
  return apiFetch<DashboardStats>("/api/admin/stats");
}
