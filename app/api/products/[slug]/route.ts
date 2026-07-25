import { NextRequest, NextResponse } from "next/server";

import {
  createProductSchema,
  toggleProductFlagsSchema,
} from "@/lib/validations/product";

import { formatProduct } from "@/lib/products/format-product";
import { getProductBySlug } from "@/lib/products/get-product-by-slug";
import { updateProduct } from "@/lib/products/update-product";
import { toggleProductFlags } from "@/lib/products/toggle-product-flags";
import { deleteProduct } from "@/lib/products/delete-product";
import { getCurrentAdminOrThrow } from "@/lib/auth";
import { formatZodError } from "@/lib/validations/format-zod-error";
import { AppError } from "@/lib/errors";

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

/* -------------------------------------------------------------------------- */
/*                                    GET                                     */
/* -------------------------------------------------------------------------- */

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(formatProduct(product));
  } catch (error) {
    console.error("GET_PRODUCT_ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                        PATCH — lightweight flag toggles                    */
/* -------------------------------------------------------------------------- */

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { slug } = await params;

    const parsed = toggleProductFlagsSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const existingProduct = await getProductBySlug(slug);

    if (!existingProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const product = await toggleProductFlags(slug, parsed.data);

    return NextResponse.json(formatProduct(product));
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_PRODUCT_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                       PUT — full product replacement                      */
/* -------------------------------------------------------------------------- */

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { slug } = await params;

    const parsed = createProductSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const existingProduct = await getProductBySlug(slug);

    if (!existingProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const product = await updateProduct(slug, parsed.data);

    return NextResponse.json(formatProduct(product));
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("REPLACE_PRODUCT_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                   DELETE                                   */
/* -------------------------------------------------------------------------- */

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { slug } = await params;

    const existingProduct = await getProductBySlug(slug);

    if (!existingProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const product = await deleteProduct(slug);

    return NextResponse.json(formatProduct(product));
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_PRODUCT_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
