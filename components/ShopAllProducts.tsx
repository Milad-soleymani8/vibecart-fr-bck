"use client";

import { useMemo } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useProductFilter,
  type SortOption,
} from "@/contexts/product-filter-context";
import Link from "next/link";

interface Product {
  id: string;
  image: string;
  category: string;
  title: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice: number;
  discountPercent?: number;
  bestSeller?: boolean;
  sale?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: "coco-noir",
    image: "/images/products-main/perfume-1.jpg",
    category: "MEN",
    title: "High-End Fragrance Collection for Males",
    rating: 4.7,
    reviewCount: 1221,
    price: 565,
    originalPrice: 849,
    discountPercent: 34,
    bestSeller: true,
  },
  {
    id: "sauvage",
    image: "/images/products-main/perfume-2.jpg",
    category: "MEN",
    title: "Chief Gentleman Deluxe Fragrance - 100mL.",
    rating: 4.8,
    reviewCount: 736,
    price: 499,
    originalPrice: 899,
    discountPercent: 45,
    bestSeller: true,
  },
  {
    id: "poison-girl",
    image: "/images/products-main/perfume-3.jpg",
    category: "WOMEN",
    title: "Smudge-Proof Fluid Lip Color",
    rating: 4.8,
    reviewCount: 187,
    price: 329,
    originalPrice: 449,
    bestSeller: true,
    sale: true,
  },
  {
    id: "gift-bundle",
    image: "/images/products-main/perfume-4.jpg",
    category: "WOMEN",
    title: "Premium Scent Gift Bundle for Females",
    rating: 4.9,
    reviewCount: 732,
    price: 565,
    originalPrice: 849,
    discountPercent: 34,
    bestSeller: true,
  },
];

const SORT_OPTIONS: Array<{ label: string; value: SortOption }> = [
  { label: "Featured", value: "featured" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "customer rating", value: "rating" },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex h-full flex-col">
      <div className="relative overflow-hidden rounded-md bg-muted">
        <div className="absolute left-2 top-2 z-10 flex gap-1.5">
          {product.bestSeller ? (
            <Badge className="rounded bg-amber-200 text-amber-900 hover:bg-amber-200">
              Best Seller
            </Badge>
          ) : null}
          {product.sale ? (
            <Badge className="rounded bg-sky-500 text-white hover:bg-sky-500">
              Sale
            </Badge>
          ) : null}
        </div>

        {product.discountPercent ? (
          <Badge className="absolute bottom-2 left-2 z-10 rounded bg-black/70 text-white hover:bg-black/70">
            {product.discountPercent}% OFF
          </Badge>
        ) : null}

        <img
          src={product.image}
          alt={product.title}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>

      <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground">
        {product.category}
      </p>
      <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-sm font-semibold text-foreground sm:min-h-[3rem] sm:text-base">
        {product.title}
      </h3>

      <div className="mt-2 flex items-center gap-1.5 text-sm">
        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        <span className="font-medium text-foreground">{product.rating}</span>
        <span className="text-muted-foreground">({product.reviewCount})</span>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span className="text-base font-bold text-foreground sm:text-lg">
          ${product.price.toFixed(2)}
        </span>
        <span className="text-sm text-muted-foreground line-through">
          ${product.originalPrice.toFixed(2)}
        </span>
      </div>

      <Button className="mt-4 w-full rounded-full bg-neutral-900 text-xs font-semibold uppercase tracking-wide text-white hover:bg-neutral-800">
        <Link href="/product">View Product</Link>
      </Button>
    </div>
  );
}

function SortDropdown() {
  const { sortOption, setSortOption } = useProductFilter();

  const handleValueChange = (value: SortOption | null) => {
    if (value) {
      setSortOption(value);
    }
  };

  return (
    <Select value={sortOption} onValueChange={handleValueChange}>
      <SelectTrigger className="min-w-[180px] rounded-md bg-neutral-900 text-white [&>svg]:text-white">
        <SelectValue placeholder="Featured" />
      </SelectTrigger>
      <SelectContent className="bg-neutral-900 text-white">
        {SORT_OPTIONS.map((opt) => (
          <SelectItem key={opt.value} value={opt.value} className="text-white">
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default function ShopAllProducts() {
  const { openFilterModal, appliedFilters, sortOption } = useProductFilter();

  const filteredAndSortedProducts = useMemo(() => {
    const [min, max] = appliedFilters.priceRange;

    const filtered = PRODUCTS.filter((p) => p.price >= min && p.price <= max);

    const sorted = [...filtered];

    if (sortOption === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [appliedFilters, sortOption]);

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
          Shop All Products
        </h1>

        <div className="flex items-center gap-3">
          <Button
            onClick={openFilterModal}
            className="rounded-md bg-neutral-900 text-white hover:bg-neutral-800"
          >
            <p className="flex flex-row gap-3 items-center">
              <span>Filter</span>
              <span>+</span>
            </p>
          </Button>
          <SortDropdown />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 items-stretch gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
        {filteredAndSortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
