import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { applyCouponPreview } from "@/lib/coupons/apply-coupon-preview";
import { applyCouponSchema } from "@/lib/validations/coupon";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUserOrThrow();

    const parsed = applyCouponSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const totals = await applyCouponPreview(user.id, parsed.data.code);

    return NextResponse.json(totals);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("VALIDATE_COUPON_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
