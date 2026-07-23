"use client";

import { useState } from "react";
import { useAllProductsAdmin, useToggleProductFlag } from "@/hooks/useProducts";

export default function AdminBestSellersPage() {
  const [search, setSearch] = useState("");
  const { data, isPending } = useAllProductsAdmin({ search, limit: 50 });
  const toggleFlag = useToggleProductFlag();

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">
        Best Sellers
      </h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="mb-4 w-full max-w-sm border border-neutral-300 px-3 py-2 text-sm"
      />

      {isPending && <p className="text-sm text-neutral-500">Loading...</p>}

      {!isPending && data && (
        <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left text-neutral-500">
              <tr>
                <th className="px-4 py-2.5">Product</th>
                <th className="px-4 py-2.5">Brand</th>
                <th className="px-4 py-2.5">Active</th>
                <th className="px-4 py-2.5">Best Seller</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((product) => (
                <tr key={product.id} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5">{product.title}</td>
                  <td className="px-4 py-2.5">{product.brand.name}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${product.isActive ? "bg-emerald-100 text-emerald-700" : "bg-neutral-100 text-neutral-500"}`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="checkbox"
                      checked={product.isBestSeller}
                      disabled={toggleFlag.isPending}
                      onChange={(e) =>
                        toggleFlag.mutate({
                          slug: product.slug,
                          field: "isBestSeller",
                          value: e.target.checked,
                        })
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
