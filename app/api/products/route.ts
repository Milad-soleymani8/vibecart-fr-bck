import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

import { productInclude } from "@/lib/products/product-include";
import { formatProduct } from "@/lib/products/format-product";
import { buildProductFilters } from "@/lib/products/product-filters";
import { getProductSort } from "@/lib/products/product-sort";

import { createProductSchema } from "@/lib/validations/product";

import { createProduct } from "@/lib/products/create-product";

export async function GET(request: NextRequest) {
  try {
    const searchParams = new URL(request.url).searchParams;

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);

    const limit = Math.min(Number(searchParams.get("limit")) || 12, 50);

    const skip = (page - 1) * limit;

    const where = buildProductFilters(searchParams);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,

        skip,
        take: limit,

        orderBy: getProductSort(searchParams.get("sort") ?? "newest"),

        include: productInclude,
      }),

      prisma.product.count({
        where,
      }),
    ]);

    return NextResponse.json({
      data: products.map(formatProduct),

      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("GET_PRODUCTS_ERROR:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = createProductSchema.parse(await request.json());

    const brand = await prisma.brand.findUnique({
      where: {
        id: body.brandId,
      },
    });

    const category = await prisma.category.findUnique({
      where: {
        id: body.categoryId,
      },
    });

    console.log("BODY:", body);
    console.log("BRAND:", brand);
    console.log("CATEGORY:", category);

    const product = await createProduct(body);

    return NextResponse.json(formatProduct(product), {
      status: 201,
    });
  } catch (error) {
    console.error("CREATE_PRODUCT_ERROR:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
