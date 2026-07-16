import { NextRequest, NextResponse } from "next/server";

import { createBrandSchema } from "@/lib/validations/brand";

import { createBrand } from "@/lib/brands/create-brand";
import { getBrands } from "@/lib/brands/get-brands";
import { formatBrand } from "@/lib/brands/format-brand";

/* -------------------------------------------------------------------------- */
/*                                    GET                                     */
/* -------------------------------------------------------------------------- */

export async function GET() {
  try {
    const brands = await getBrands();

    return NextResponse.json(brands.map(formatBrand));
  } catch (error) {
    console.error("GET_BRANDS_ERROR:", error);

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
    const body = createBrandSchema.parse(await request.json());

    const brand = await createBrand(body);

    return NextResponse.json(formatBrand(brand), {
      status: 201,
    });
  } catch (error) {
    console.error("CREATE_BRAND_ERROR:", error);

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
