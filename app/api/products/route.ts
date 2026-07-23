import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

import { productInclude } from "@/lib/products/product-include";
import { formatProduct } from "@/lib/products/format-product";
import { buildProductFilters } from "@/lib/products/product-filters";
import { getProductSort } from "@/lib/products/product-sort";

import { createProductSchema } from "@/lib/validations/product";
import { createProduct } from "@/lib/products/create-product";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET(request: NextRequest) {
  try {
    const searchParams = new URL(request.url).searchParams;
    const isAdminRequest = searchParams.get("all") === "true";

    if (isAdminRequest) {
      await getCurrentAdminOrThrow();
    }

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 12, 50);
    const skip = (page - 1) * limit;

    const where = buildProductFilters(searchParams, {
      includeInactive: isAdminRequest,
    });

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: getProductSort(searchParams.get("sort") ?? "newest"),
        include: productInclude,
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      data: products.map(formatProduct),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }
    console.error("GET_PRODUCTS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const parsed = createProductSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const body = parsed.data;

    const [brand, category] = await Promise.all([
      prisma.brand.findUnique({ where: { id: body.brandId } }),
      prisma.category.findUnique({ where: { id: body.categoryId } }),
    ]);

    if (!brand) {
      return NextResponse.json(
        { message: "Brand not found." },
        { status: 400 },
      );
    }

    if (!category) {
      return NextResponse.json(
        { message: "Category not found." },
        { status: 400 },
      );
    }

    const product = await createProduct(body);

    return NextResponse.json(formatProduct(product), { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_PRODUCT_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
