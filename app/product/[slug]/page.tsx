"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import {
  Star,
  StarHalf,
  Clock,
  ShieldCheck,
  Droplet,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import ProductAccordion from "./ProductAccordion";
import CustomerReviews from "./CustomerReviews";
import SimilarProducts from "./SimilarProducts";
import { useProduct } from "@/hooks/useProducts";
import { useAddToCart } from "@/hooks/useCart";
import type { Product, ProductVariant } from "@/types/product";

const benefits = [
  { icon: Clock, label: "LONG-LASTING" },
  { icon: ShieldCheck, label: "CERTIFIED" },
  { icon: Droplet, label: "QUALITY\nCHECKED OILS" },
  { icon: MapPin, label: "MADE IN UK" },
];

const promoMessages = [
  { emoji: "⭐", text: "Free delivery on all special orders" },
  { emoji: "🎁", text: "Buy any 3 products and get 1 more" },
  { emoji: "🎁", text: "1Body wash cleanser + 5 SKIN CARE PRODUCTS @ $1500" },
];

const PromoBanner: React.FC = () => {
  return (
    <div className="w-full bg-yellow-200 py-3 -mt-1 overflow-hidden">
      <style>
        {`
          @keyframes promo-float {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .promo-track {
            animation: promo-float 20s linear infinite;
          }
        `}
      </style>
      <div className="promo-track flex items-center gap-16 w-max text-xs sm:text-sm text-neutral-800">
        {[...promoMessages, ...promoMessages].map((msg, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap">
            <span>{msg.emoji}</span>
            <span>{msg.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const ProductImageCarousel: React.FC<{ images: Product["images"] }> = ({
  images,
}) => {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: "start" });

  if (images.length === 0) {
    return (
      <div className="max-sm:h-[516px] w-[516px] h-[580px] max-w-full bg-neutral-100 mx-auto lg:mx-0" />
    );
  }

  return (
    <div
      className="max-sm:h-[516px] w-[516px] h-[580px] max-w-full overflow-hidden mx-auto lg:mx-0"
      ref={emblaRef}
    >
      <div className="flex h-full">
        {images.map((img) => (
          <div
            key={img.id}
            className="flex-[0_0_100%] h-full flex items-center justify-center"
          >
            <img
              src={img.image}
              alt={img.alt ?? "Product image"}
              className="w-full h-full object-fill"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <Star
          key={`f-${i}`}
          size={14}
          className="fill-yellow-400 text-yellow-400 sm:w-[18px] sm:h-[18px]"
        />
      ))}
      {hasHalf && (
        <StarHalf
          size={14}
          className="fill-yellow-400 text-yellow-400 sm:w-[18px] sm:h-[18px]"
        />
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <Star
          key={`e-${i}`}
          size={14}
          className="fill-neutral-200 text-neutral-200 sm:w-[18px] sm:h-[18px]"
        />
      ))}
    </div>
  );
};

const VariantSelector: React.FC<{
  variants: ProductVariant[];
  selected: ProductVariant | null;
  onSelect: (variant: ProductVariant) => void;
}> = ({ variants, selected, onSelect }) => {
  if (variants.length <= 1) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          onClick={() => onSelect(variant)}
          disabled={variant.stock === 0}
          className={`px-4 py-2 text-sm border rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
            selected?.id === variant.id
              ? "border-black bg-black text-white"
              : "border-neutral-300 text-neutral-800 hover:border-black"
          }`}
        >
          {variant.size}
        </button>
      ))}
    </div>
  );
};

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const { data: product, isLoading, isError } = useProduct(slug);
  const addToCart = useAddToCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null,
  );

  const activeVariant = selectedVariant ?? product?.defaultVariant ?? null;

  function handleAddToCart() {
    if (!activeVariant) return;

    addToCart.mutate(
      { variantId: activeVariant.id, quantity },
      {
        onSuccess: () => {
          toast.success("Added to cart.");
        },
      },
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-neutral-500">Loading...</p>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-neutral-500">Product not found.</p>
      </div>
    );
  }

  const outOfStock = !activeVariant || activeVariant.stock === 0;

  return (
    <div className="w-full bg-white">
      <PromoBanner />
      <section className="max-w-6xl mx-auto px-6 pt-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-16">
          <ProductImageCarousel images={product.images} />

          <div className="w-full max-w-[516px]">
            <h1 className="font-serif text-xl sm:text-3xl text-neutral-900">
              {product.title}
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-slate-500 tracking-wide">
              {product.gender}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={product.averageRating} />
              <span className="text-xs sm:text-sm font-medium text-neutral-800">
                {product.averageRating.toFixed(1)}
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-2xl sm:text-3xl font-bold text-neutral-900">
                    $
                    {(
                      activeVariant?.price ??
                      product.displayPrice ??
                      0
                    ).toFixed(2)}
                  </span>
                  {(activeVariant?.originalPrice ??
                  product.displayOriginalPrice) ? (
                    <span className="text-base sm:text-lg text-slate-400 line-through">
                      $
                      {(
                        activeVariant?.originalPrice ??
                        product.displayOriginalPrice
                      )?.toFixed(2)}
                    </span>
                  ) : null}
                  {(activeVariant?.discountPercent ??
                    product.displayDiscountPercent) > 0 ? (
                    <span className="text-base sm:text-lg font-semibold text-red-500">
                      -
                      {activeVariant?.discountPercent ??
                        product.displayDiscountPercent}
                      %
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                  Inclusive of all taxes
                </p>
              </div>
            </div>

            <div className="mt-4">
              <VariantSelector
                variants={product.variants}
                selected={activeVariant}
                onSelect={(variant) => {
                  setSelectedVariant(variant);
                  setQuantity(1);
                }}
              />
            </div>

            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending || outOfStock}
              className="mt-6 w-full bg-black text-white text-xs sm:text-sm font-semibold tracking-wide py-3 sm:py-4 hover:bg-neutral-800 transition-colors disabled:opacity-60"
            >
              {outOfStock
                ? "OUT OF STOCK"
                : addToCart.isPending
                  ? "ADDING..."
                  : "ADD TO CART"}
            </button>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.label}
                    className="bg-neutral-100 flex flex-col items-center justify-center text-center py-4 sm:py-6 px-2"
                  >
                    <Icon
                      size={18}
                      className="text-neutral-900 sm:w-[22px] sm:h-[22px]"
                    />
                    <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs font-semibold text-slate-600 whitespace-pre-line leading-snug">
                      {benefit.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <ProductAccordion product={product} />
        <CustomerReviews slug={slug} />
      </section>
      <SimilarProducts
        categoryId={product.category.id}
        excludeId={product.id}
      />
    </div>
  );
}
