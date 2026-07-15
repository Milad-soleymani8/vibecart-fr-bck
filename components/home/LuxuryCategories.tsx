import React from "react";

interface Category {
  name: string;
  image: string;
}

const categories: Category[] = [
  {
    name: "COSMETICS",
    image: "/images/categories/cosmetics.jpg",
  },
  {
    name: "SKINCARE",
    image: "/images/categories/skin-care.jpg",
  },
  {
    name: "LUXURY PERFUMES",
    image: "/images/categories/luxury-perfume.jpg",
  },
  {
    name: "BATH & BODY",
    image: "/images/categories/bath-body.jpg",
  },
  {
    name: "SKIN DEODORANTS",
    image: "/images/categories/skin-deodorant.jpg",
  },
  {
    name: "GIFT SETS",
    image: "/images/categories/gift-set.jpg",
  },
];

const LuxuryCategories: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
      <h2 className="text-center font-serif font-bold text-2xl lg:text-[26px] tracking-tight text-neutral-900 mb-10">
        LUXURY CATEGORIES
      </h2>

      <div className=" grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 lg:gap-x-6 max-w-7xl mx-auto justify-items-center">
        {categories.map((category) => (
          <div
            key={category.name}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="aspect-square overflow-hidden rounded-sm bg-neutral-100">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-serif text-sm sm:text-base tracking-wide text-neutral-900">
              {category.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LuxuryCategories;
