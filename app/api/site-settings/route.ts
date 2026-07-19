import { NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getSiteSettings } from "@/lib/site-settings/get-site-settings";
import { AppError } from "@/lib/errors";

export async function GET() {
  try {
    await getCurrentAdminOrThrow();

    const settings = await getSiteSettings();

    return NextResponse.json(settings);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_SITE_SETTINGS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
