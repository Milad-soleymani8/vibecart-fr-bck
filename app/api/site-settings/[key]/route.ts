import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { upsertSiteSetting } from "@/lib/site-settings/upsert-site-SiteSetting";
import { upsertSiteSettingSchema } from "@/lib/validations/site-setting";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ key: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { key } = await params;

    const parsed = upsertSiteSettingSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const setting = await upsertSiteSetting(key, parsed.data);

    return NextResponse.json(setting);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_SITE_SETTING_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
