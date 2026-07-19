"use client";
import React, { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Star,
  StarHalf,
  Minus,
  Plus,
  Clock,
  ShieldCheck,
  Droplet,
  MapPin,
} from "lucide-react";
import ProductAccordion from "./ProductAccordion";
import CustomerReviews from "./CustomerReviews";
import SimilarProducts from "./SimilarProducts";
import { toast } from "sonner";
import { useAddToCart } from "@/hooks/useCart";

const productImages: string[] = [
  "images/product-page/perfume-1.jpg",
  "images/product-page/perfume-2.png",
  "images/product-page/perfume-3.png",
];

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

const ProductImageCarousel: React.FC = () => {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: "start" });

  return (
    <div
      className="max-sm:h-[516px] w-[516px] h-[580px] max-w-full overflow-hidden mx-auto lg:mx-0"
      ref={emblaRef}
    >
      <div className="flex h-full">
        {productImages.map((src, i) => (
          <div
            key={i}
            className="flex-[0_0_100%] h-full flex items-center justify-center"
          >
            <img
              src={src}
              alt={`Product view ${i + 1}`}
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

const QuantityStepper: React.FC<{
  quantity: number;
  onChange: (q: number) => void;
}> = ({ quantity, onChange }) => {
  const decrement = useCallback(() => {
    onChange(Math.max(1, quantity - 1));
  }, [quantity, onChange]);

  const increment = useCallback(() => {
    onChange(quantity + 1);
  }, [quantity, onChange]);

  const boxClass =
    "w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center border border-neutral-300 text-neutral-800";

  return (
    <div className="flex items-stretch">
      <button
        onClick={decrement}
        aria-label="Decrease quantity"
        className={`${boxClass} border-r-0 hover:bg-neutral-100`}
      >
        <Minus size={14} className="sm:w-4 sm:h-4" />
      </button>
      <div className={`${boxClass} font-medium text-sm sm:text-base`}>
        {quantity}
      </div>
      <button
        onClick={increment}
        aria-label="Increase quantity"
        className={`${boxClass} border-l-0 hover:bg-neutral-100`}
      >
        <Plus size={14} className="sm:w-4 sm:h-4" />
      </button>
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useAddToCart();

  // TEMPORARY: replace with the real variantId once this page is wired to
  // GET /api/products/[slug]
  const TEST_VARIANT_ID = "cmrlvw0mz002uu9burt7ge9yz";

  function handleAddToCart() {
    addToCart.mutate(
      { variantId: TEST_VARIANT_ID, quantity },
      {
        onSuccess: () => {
          toast.success("Added to cart.");
        },
      },
    );
  }

  return (
    <div className="w-full bg-white">
      <PromoBanner />

      <section className="max-w-6xl mx-auto px-6 pt-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-16">
          <ProductImageCarousel />

          <div className="w-full max-w-[516px]">
            <h1 className="font-serif text-xl sm:text-3xl text-neutral-900">
              COCO NOIR CHANNEL PARIS
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-slate-500 tracking-wide">
              MEN
            </p>

            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={4.4} />
              <span className="text-xs sm:text-sm font-medium text-neutral-800">
                4.4
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                (1221 reviews)
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-2xl sm:text-3xl font-bold text-neutral-900">
                    $525
                  </span>
                  <span className="text-base sm:text-lg text-slate-400 line-through">
                    $860
                  </span>
                  <span className="text-base sm:text-lg font-semibold text-red-500">
                    -39%
                  </span>
                </div>
                <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                  Inclusive of all taxes
                </p>
              </div>

              <QuantityStepper quantity={quantity} onChange={setQuantity} />
            </div>

            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending}
              className="mt-6 w-full bg-black text-white text-xs sm:text-sm font-semibold tracking-wide py-3 sm:py-4 hover:bg-neutral-800 transition-colors disabled:opacity-60"
            >
              {addToCart.isPending ? "ADDING..." : "ADD TO CART"}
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
        <ProductAccordion />
        <CustomerReviews />
      </section>
      <SimilarProducts />
    </div>
  );
};

export default ProductDetail;
