"use client";

import { useAdminStats } from "@/hooks/useAdminStats";

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-neutral-900">{value}</p>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { data: stats, isPending } = useAdminStats();

  if (isPending) {
    return <p className="text-sm text-neutral-500">Loading...</p>;
  }

  if (!stats) return null;

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Revenue"
          value={`$${stats.totalRevenue.toFixed(2)}`}
        />
        <StatCard label="Total Orders" value={stats.totalOrders} />
        <StatCard label="Pending Orders" value={stats.pendingOrders} />
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Active Products" value={stats.totalProducts} />
        <StatCard label="Low Stock Variants" value={stats.lowStockVariants} />
      </div>

      <div className="mt-8">
        <h2 className="font-serif text-lg text-neutral-900 mb-3">
          Recent Orders
        </h2>
        <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left text-neutral-500">
              <tr>
                <th className="px-4 py-2.5">Order #</th>
                <th className="px-4 py-2.5">Customer</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Total</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5">{order.orderNumber}</td>
                  <td className="px-4 py-2.5">
                    {order.user.firstName} {order.user.lastName}
                  </td>
                  <td className="px-4 py-2.5">{order.status}</td>
                  <td className="px-4 py-2.5">${order.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
