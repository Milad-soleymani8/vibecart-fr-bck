type Product = {
  id: number;
  category: string;
  title: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice: number;
  discount: string;
  bestSeller?: boolean;
  sale?: boolean;
};

const products: Product[] = [
  {
    id: 1,
    category: "MEN",
    title: "High-End Fragrance Collection for Males",
    image: "/images/products-main/perfume-1.jpg",
    rating: 4.7,
    reviews: 1221,
    price: 565,
    oldPrice: 849,
    discount: "34% OFF",
    bestSeller: true,
  },
  {
    id: 2,
    category: "MEN",
    title: "Chief Gentleman Deluxe Fragrance - 100mL.",
    image: "/images/products-main/perfume-2.jpg",
    rating: 4.8,
    reviews: 736,
    price: 499,
    oldPrice: 899,
    discount: "45% OFF",
    bestSeller: true,
  },
  {
    id: 3,
    category: "WOMEN",
    title: "Smudge-Proof Fluid Lip Color",
    image: "/images/products-main/perfume-3.jpg",
    rating: 4.8,
    reviews: 187,
    price: 329,
    oldPrice: 449,
    discount: "",
    bestSeller: true,
    sale: true,
  },
  {
    id: 4,
    category: "WOMEN",
    title: "Premium Scent Gift Bundle for Females",
    image: "/images/products-main/perfume-4.jpg",
    rating: 4.9,
    reviews: 732,
    price: 565,
    oldPrice: 849,
    discount: "34% OFF",
    bestSeller: true,
  },
];

export default function SimilarProducts() {
  return (
    <section className="py-16 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl tracking-tight font-semibold uppercase tracking-[0.03em] lg:mb-4 lg:text-[26px]">
          YOU MAY ALSO LIKE{" "}
        </h2>

        <div className="relative">
          <div className="scrollbar-hide flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain lg:grid lg:grid-cols-4 lg:overflow-visible">
            {products.map((product) => (
              <article
                key={product.id}
                className="snap-start shrink-0 basis-[88%] min-[480px]:basis-[75%] sm:basis-[60%] md:basis-[42%] lg:basis-auto rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
              >
                <div className="relative">
                  <div className="absolute left-0 top-0 z-10 flex gap-1.5">
                    {product.bestSeller && (
                      <span className="rounded bg-[#E7BE78] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                        Best Seller
                      </span>
                    )}

                    {product.sale && (
                      <span className="rounded bg-sky-400 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                        Sale
                      </span>
                    )}
                  </div>

                  <img
                    src={product.image}
                    alt={product.title}
                    className="mx-auto h-[280px] w-full object-contain transition duration-300 hover:scale-105 min-[500px]:h-[340px] md:h-[420px] md:object-cover"
                  />

                  {product.discount && (
                    <span className="absolute bottom-0 left-0 rounded bg-neutral-700 px-2 py-1 text-[11px] font-semibold text-white">
                      {product.discount}
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-gray-500">
                    {product.category}
                  </p>

                  <h3 className="mt-1 line-clamp-2 min-h-[48px] font-serif text-base font-semibold leading-6 text-neutral-900">
                    {product.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-[13px] text-yellow-500">★</span>

                    <span className="text-sm font-medium">
                      {product.rating}
                    </span>

                    <span className="text-[13px] text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[18px] font-bold text-neutral-900">
                      ${product.price.toFixed(2)}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  </div>

                  <button className="mt-5 h-10 w-[92%] rounded-full bg-black text-[14px] font-medium uppercase text-white transition-colors hover:bg-neutral-800">
                    View Product
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center">
          <button className="h-12 w-full max-w-xs rounded-xl border-2 border-black font-serif text-[15px] uppercase transition-colors hover:bg-black hover:text-white">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
