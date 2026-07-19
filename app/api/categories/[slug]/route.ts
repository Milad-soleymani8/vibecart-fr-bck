import { NextRequest, NextResponse } from "next/server";

import { createCategorySchema } from "@/lib/validations/category";

import { formatCategory } from "@/lib/categories/format-category";
import { getCategoryBySlug } from "@/lib/categories/get-category-by-slug";
import { updateCategory } from "@/lib/categories/update-category";
import { deleteCategory } from "@/lib/categories/delete-category";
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

    const category = await getCategoryBySlug(slug);

    if (!category) {
      return NextResponse.json(
        {
          message: "Category not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(formatCategory(category));
  } catch (error) {
    console.error("GET_CATEGORY_ERROR:", error);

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
    const { slug } = await params;

    const parsed = createCategorySchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const existingCategory = await getCategoryBySlug(slug);

    if (!existingCategory) {
      return NextResponse.json(
        {
          message: "Category not found",
        },
        {
          status: 404,
        },
      );
    }

    const category = await updateCategory(slug, parsed.data);

    return NextResponse.json(formatCategory(category));
  } catch (error) {
    console.error("UPDATE_CATEGORY_ERROR:", error);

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
/*                                  DELETE                                    */
/* -------------------------------------------------------------------------- */

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const { slug } = await params;

    const existingCategory = await getCategoryBySlug(slug);

    if (!existingCategory) {
      return NextResponse.json(
        {
          message: "Category not found",
        },
        {
          status: 404,
        },
      );
    }

    const category = await deleteCategory(slug);

    return NextResponse.json(formatCategory(category));
  } catch (error) {
    console.error("DELETE_CATEGORY_ERROR:", error);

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
