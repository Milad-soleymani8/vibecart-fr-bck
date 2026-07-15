type Combo = {
  id: number;
  title: string;
  image: string;
};

const combos: Combo[] = [
  {
    id: 1,
    title: "DAILY ESSENTIAL PERFUME",
    image: "/images/combos/combos-1.jpg",
  },
  {
    id: 2,
    title: "MEDICUBE SKIN CARE",
    image: "/images/combos/combos-2.jpg",
  },
  {
    id: 3,
    title: "FRAGRANCE TEAM SET",
    image: "/images/combos/combos-3.jpg",
  },
];

export default function SpecialCombos() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl tracking-tight font-semibold text-[26px]">
          SPECIAL COMBOS
        </h2>

        <div className="relative">
          <div className="scrollbar-hide flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain lg:grid lg:grid-cols-3 lg:overflow-visible">
            {combos.map((item) => (
              <article
                key={item.id}
                className="snap-start shrink-0 basis-[88%] sm:basis-[70%] md:basis-[45%] lg:basis-auto lg:min-w-0"
              >
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[300px] lg:h-[400px] object-fill transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 text-center font-serif text-sm font-medium uppercase tracking-[0.12em]">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
