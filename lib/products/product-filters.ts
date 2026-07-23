import { Gender, Prisma } from "@/lib/generated/prisma/client";

function parseListParam(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

export function buildProductFilters(
  searchParams: URLSearchParams,
  options: { includeInactive?: boolean } = {},
): Prisma.ProductWhereInput {
  const categoryId = searchParams.get("categoryId");
  const excludeId = searchParams.get("excludeId");
  const gender = searchParams.get("gender");
  const search = searchParams.get("search");
  const availability = searchParams.get("availability");
  const isBestSeller = searchParams.get("bestSeller");

  const categorySlugs = [
    ...(searchParams.get("category") ? [searchParams.get("category")!] : []),
    ...parseListParam(searchParams.get("categories")),
  ];

  const brandSlugs = [
    ...(searchParams.get("brand") ? [searchParams.get("brand")!] : []),
    ...parseListParam(searchParams.get("brands")),
  ];

  const genderValues = [
    ...(gender && Object.values(Gender).includes(gender as Gender)
      ? [gender as Gender]
      : []),
    ...parseListParam(searchParams.get("genders")).filter((g) =>
      Object.values(Gender).includes(g as Gender),
    ),
  ] as Gender[];

  const minPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;

  const maxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;

  return {
    ...(categoryId && { categoryId }),

    ...(categorySlugs.length > 0 && {
      category: { slug: { in: categorySlugs } },
    }),

    ...(excludeId && { id: { not: excludeId } }),

    ...(brandSlugs.length > 0 && {
      brand: { slug: { in: brandSlugs } },
    }),

    ...(genderValues.length > 0 && {
      gender: { in: genderValues },
    }),

    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { shortDescription: { contains: search, mode: "insensitive" } },
      ],
    }),

    ...(minPrice !== undefined || maxPrice !== undefined
      ? {
          displayPrice: {
            ...(minPrice !== undefined && { gte: minPrice }),
            ...(maxPrice !== undefined && { lte: maxPrice }),
          },
        }
      : {}),

    ...(availability === "in-stock" && {
      variants: { some: { isActive: true, stock: { gt: 0 } } },
    }),

    ...(availability === "out-of-stock" && {
      variants: { none: { isActive: true, stock: { gt: 0 } } },
    }),

    ...(isBestSeller === "true" && { isBestSeller: true }),

    ...(!options.includeInactive && { isActive: true }),
  };
}
