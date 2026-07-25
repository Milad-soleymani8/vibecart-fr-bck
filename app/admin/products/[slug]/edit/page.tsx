"use client";

import { useRouter, useParams } from "next/navigation";
import ProductForm from "@/components/admin/products/productForm";
import { useProduct, useReplaceProduct } from "@/hooks/useProducts";
import type { ProductInput } from "@/types/admin-product";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const { data: product, isPending } = useProduct(params.slug);
  const replaceProduct = useReplaceProduct();

  function handleSubmit(values: ProductInput) {
    replaceProduct.mutate(
      { slug: params.slug, data: values },
      { onSuccess: () => router.push("/admin/products") },
    );
  }

  if (isPending) return <p className="text-sm text-neutral-500">Loading...</p>;
  if (!product)
    return <p className="text-sm text-neutral-500">Product not found.</p>;

  const initialValues: ProductInput = {
    title: product.title,
    slug: product.slug,
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    ingredients: product.ingredients ?? "",
    benefits: product.benefits ?? "",
    gender: product.gender,
    brandId: product.brand.id,
    categoryId: product.category.id,
    isFeatured: product.isFeatured,
    isBestSeller: product.isBestSeller,
    isActive: product.isActive,
    variants: product.variants.map((v) => ({
      sku: v.sku,
      size: v.size,
      price: v.price,
      originalPrice: v.originalPrice,
      stock: v.stock,
      isDefault: v.isDefault,
    })),
    images: product.images.map((img) => ({
      image: img.image,
      sortOrder: img.sortOrder,
      alt: img.alt ?? "",
    })),
  };

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">
        Edit Product
      </h1>
      <ProductForm
        initialValues={initialValues}
        isSaving={replaceProduct.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
