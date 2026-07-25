"use client";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.defaultImage?.image ?? product.images[0]?.image;

  return (
    <article className="snap-start shrink-0 basis-[88%] rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] min-[480px]:basis-[75%] sm:basis-[60%] md:basis-[42%] lg:basis-auto">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative">
          <div className="absolute left-0 top-0 z-10 flex gap-1.5">
            {product.isBestSeller && (
              <span className="rounded bg-[#E7BE78] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                Best Seller
              </span>
            )}

            {product.displayDiscountPercent > 0 && (
              <span className="rounded bg-sky-400 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                Sale
              </span>
            )}
          </div>

          <img
            src={image}
            alt={product.title}
            className="mx-auto h-[280px] w-full object-contain transition duration-300 hover:scale-105 min-[500px]:h-[340px] md:h-[420px] md:object-contain"
          />

          {product.displayDiscountPercent > 0 && (
            <span className="absolute bottom-0 left-0 rounded bg-neutral-700 px-2 py-1 text-[11px] font-semibold text-white">
              {product.displayDiscountPercent}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4">
        <p className="text-[11px] uppercase tracking-[0.08em] text-gray-500">
          {product.category.name}
        </p>

        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 min-h-[48px] font-serif text-base font-semibold leading-6 text-neutral-900 hover:underline">
            {product.title}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1">
          <span className="text-[13px] text-yellow-500">★</span>
          <span className="text-sm font-medium">
            {product.averageRating.toFixed(1)}
          </span>
          <span className="text-[13px] text-gray-500">
            ({product.reviewCount})
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-[18px] font-bold text-neutral-900">
            ${product.displayPrice?.toFixed(2)}
          </span>

          {product.displayOriginalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.displayOriginalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <Link href={`/product/${product.slug}`}>
          <button className="mt-5 h-10 w-[92%] rounded-full bg-black text-[14px] font-medium uppercase text-white transition-colors hover:bg-neutral-800">
            View Product
          </button>
        </Link>
      </div>
    </article>
  );
}
