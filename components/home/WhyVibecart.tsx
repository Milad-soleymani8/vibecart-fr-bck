import React from "react";

interface Feature {
  image: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    image: "/images/features/Rabbit.png",
    title: "CRUELTY FREE",
    description:
      "Compassion in every drop: Our promise of ethical, cruelty-free products.",
  },
  {
    image: "/images/features/Droplet.png",
    title: "FRAGRANCE FORWARD",
    description: "Opulent and imported fragrance oils in each creation.",
  },
  {
    image: "/images/features/Wallet.png",
    title: "AFFORDABLE LUXURY",
    description: "Compassion and promise ethical in each creation",
  },
  {
    image: "/images/features/Users.png",
    title: "GENDER NEUTRAL",
    description: "Compassion and promise ethical in each creation",
  },
];

const WhyVibecart: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-10">
      <h2 className="text-center font-serif font-bold text-2xl lg:text-[26px] tracking-tight text-neutral-900 mb-10">
        WHY VIBECART
      </h2>

      <div className="mx-auto grid grid-cols-2 justify-items-center gap-x-2 gap-y-4 lg:grid-cols-4 lg:px-10 lg:gap-x-10">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col items-center text-center px-2"
          >
            <div className="size-12.5 max-sm:size-16 flex items-center justify-center leading-none text-[42px]">
              <img src={feature.image} />
            </div>
            <h3 className="mt-4 font-serif text-base sm:text-lg tracking-wider text-neutral-900">
              {feature.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyVibecart;
