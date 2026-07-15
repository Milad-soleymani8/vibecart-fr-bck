import { Gender, Prisma } from "@/lib/generated/prisma/client";

export function buildProductFilters(
  searchParams: URLSearchParams,
): Prisma.ProductWhereInput {
  const category = searchParams.get("category");
  const brand = searchParams.get("brand");
  const gender = searchParams.get("gender");
  const search = searchParams.get("search");

  const minPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;

  const maxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;

  return {
    isActive: true,

    ...(category && {
      category: {
        slug: category,
      },
    }),

    ...(brand && {
      brand: {
        slug: brand,
      },
    }),

    ...(gender &&
      Object.values(Gender).includes(gender as Gender) && {
        gender: gender as Gender,
      }),

    ...(search && {
      OR: [
        {
          title: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          shortDescription: {
            contains: search,
            mode: "insensitive",
          },
        },
      ],
    }),

    ...(minPrice !== undefined || maxPrice !== undefined
      ? {
          displayPrice: {
            ...(minPrice !== undefined && {
              gte: minPrice,
            }),

            ...(maxPrice !== undefined && {
              lte: maxPrice,
            }),
          },
        }
      : {}),
  };
}
