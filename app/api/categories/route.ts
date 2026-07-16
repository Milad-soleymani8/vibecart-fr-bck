import { NextRequest, NextResponse } from "next/server";

import { createCategorySchema } from "@/lib/validations/category";

import { createCategory } from "@/lib/categories/create-category";
import { getCategories } from "@/lib/categories/get-categories";
import { formatCategory } from "@/lib/categories/format-category";

/* -------------------------------------------------------------------------- */
/*                                    GET                                     */
/* -------------------------------------------------------------------------- */

export async function GET() {
  try {
    const categories = await getCategories();

    return NextResponse.json(categories.map(formatCategory));
  } catch (error) {
    console.error("GET_CATEGORIES_ERROR:", error);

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
/*                                   POST                                     */
/* -------------------------------------------------------------------------- */

export async function POST(request: NextRequest) {
  try {
    const body = createCategorySchema.parse(await request.json());

    const category = await createCategory(body);

    return NextResponse.json(formatCategory(category), {
      status: 201,
    });
  } catch (error) {
    console.error("CREATE_CATEGORY_ERROR:", error);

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
