"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/admin/products/productForm";
import { useCreateProduct } from "@/hooks/useProducts";
import type { ProductInput } from "@/types/admin-product";

export default function NewProductPage() {
  const router = useRouter();
  const createProduct = useCreateProduct();

  function handleSubmit(values: ProductInput) {
    createProduct.mutate(values, {
      onSuccess: () => router.push("/admin/products"),
    });
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">New Product</h1>
      <ProductForm isSaving={createProduct.isPending} onSubmit={handleSubmit} />
    </div>
  );
}
