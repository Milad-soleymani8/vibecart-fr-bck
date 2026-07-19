import { NextRequest, NextResponse } from "next/server";

import { createBrandSchema } from "@/lib/validations/brand";

import { formatBrand } from "@/lib/brands/format-brand";
import { getBrandBySlug } from "@/lib/brands/get-brand-by-slug";
import { updateBrand } from "@/lib/brands/update-brand";
import { deleteBrand } from "@/lib/brands/delete-brand";
import { getCurrentAdminOrThrow } from "@/lib/auth";
import { formatZodError } from "@/lib/validations/format-zod-error";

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

    const brand = await getBrandBySlug(slug);

    if (!brand) {
      return NextResponse.json(
        {
          message: "Brand not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(formatBrand(brand));
  } catch (error) {
    console.error("GET_BRAND_ERROR:", error);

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

/* -------------------------------------------------------------------------- */
/*                                   PATCH                                    */
/* -------------------------------------------------------------------------- */

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { slug } = await params;

    const parsed = createBrandSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const existingBrand = await getBrandBySlug(slug);

    if (!existingBrand) {
      return NextResponse.json(
        {
          message: "Brand not found",
        },
        {
          status: 404,
        },
      );
    }

    const brand = await updateBrand(slug, parsed.data);

    return NextResponse.json(formatBrand(brand));
  } catch (error) {
    console.error("UPDATE_BRAND_ERROR:", error);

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

/* -------------------------------------------------------------------------- */
/*                                   DELETE                                   */
/* -------------------------------------------------------------------------- */

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { slug } = await params;

    const existingBrand = await getBrandBySlug(slug);

    if (!existingBrand) {
      return NextResponse.json(
        {
          message: "Brand not found",
        },
        {
          status: 404,
        },
      );
    }

    const brand = await deleteBrand(slug);

    return NextResponse.json(formatBrand(brand));
  } catch (error) {
    console.error("DELETE_BRAND_ERROR:", error);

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
