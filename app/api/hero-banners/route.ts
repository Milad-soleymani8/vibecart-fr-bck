import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getActiveHeroBanners } from "@/lib/hero-banners/get-active-hero-banners";
import { heroBannerCrud } from "@/lib/hero-banners/hero-banner-crud";
import { createHeroBannerSchema } from "@/lib/validations/hero-banner";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET(request: NextRequest) {
  try {
    const isAdminRequest =
      new URL(request.url).searchParams.get("all") === "true";

    if (isAdminRequest) {
      await getCurrentAdminOrThrow();
      const banners = await heroBannerCrud.getAll();
      return NextResponse.json(banners);
    }

    const banners = await getActiveHeroBanners();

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

    const parsed = createHeroBannerSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const banner = await heroBannerCrud.create(parsed.data);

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
