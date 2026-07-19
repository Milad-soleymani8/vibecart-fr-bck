import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { crazyDealCrud } from "@/lib/crazy-deals/crazy-deals-crud";
import { createCrazyDealSchema } from "@/lib/validations/crazy-deal";
import { AppError } from "@/lib/errors";
import { getActiveCrazyDeals } from "@/lib/crazy-deals/get-active-crazy-deals";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET(request: NextRequest) {
  try {
    const isAdminRequest =
      new URL(request.url).searchParams.get("all") === "true";

    if (isAdminRequest) {
      await getCurrentAdminOrThrow();
      const banners = await crazyDealCrud.getAll();
      return NextResponse.json(banners);
    }

    const banners = await getActiveCrazyDeals();

    return NextResponse.json(banners);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_HERO_BANNERS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const parsed = createCrazyDealSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const banner = await crazyDealCrud.create(parsed.data);

    return NextResponse.json(banner, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_HERO_BANNER_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
