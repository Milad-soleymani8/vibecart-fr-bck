"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";

import { useAllProductsAdmin, useDeleteProduct } from "@/hooks/useProducts";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const { data, isPending } = useAllProductsAdmin({ search, limit: 50 });
  const deleteProduct = useDeleteProduct();

  function handleDelete(slug: string, title: string) {
    if (confirm(`Delete "${title}"? This cannot be undone.`)) {
      deleteProduct.mutate(slug);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl text-neutral-900">Products</h1>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 rounded-md bg-neutral-900 text-white px-4 py-2 text-sm font-medium"
        >
          <Plus size={16} />
          New Product
        </Link>
      </div>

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
                <th className="px-4 py-2.5">Title</th>
                <th className="px-4 py-2.5">Brand</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Price</th>
                <th className="px-4 py-2.5">Active</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {data.data.map((product) => (
                <tr key={product.id} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5">{product.title}</td>
                  <td className="px-4 py-2.5">{product.brand.name}</td>
                  <td className="px-4 py-2.5">{product.category.name}</td>
                  <td className="px-4 py-2.5">
                    ${product.displayPrice?.toFixed(2) ?? "—"}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        product.isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/products/${product.slug}/edit`}
                        className="text-neutral-500 hover:text-neutral-900"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() =>
                          handleDelete(product.slug, product.title)
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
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
