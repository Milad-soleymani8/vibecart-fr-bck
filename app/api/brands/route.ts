import { NextRequest, NextResponse } from "next/server";

import { createBrandSchema } from "@/lib/validations/brand";
import { createBrand } from "@/lib/brands/create-brand";
import { getBrands } from "@/lib/brands/get-brands";
import { formatBrand } from "@/lib/brands/format-brand";
import { getCurrentAdminOrThrow } from "@/lib/auth";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET() {
  try {
    const brands = await getBrands();
    return NextResponse.json(brands.map(formatBrand));
  } catch (error) {
    console.error("GET_BRANDS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const parsed = createBrandSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const brand = await createBrand(parsed.data);

    return NextResponse.json(formatBrand(brand), { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_BRAND_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
