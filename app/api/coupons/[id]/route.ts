import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getCouponById } from "@/lib/coupons/get-coupon-by-id";
import { updateCoupon } from "@/lib/coupons/update-coupon";
import { deleteCoupon } from "@/lib/coupons/delete-coupon";
import { updateCouponSchema } from "@/lib/validations/coupon";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { id } = await params;

    const existing = await getCouponById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Coupon not found" },
        { status: 404 },
      );
    }

    const parsed = updateCouponSchema.safeParse(await request.json());

   if (!parsed.success) {
  return NextResponse.json(
    { message: "Validation failed", errors: formatZodError(parsed.error) },
    { status: 400 },
  );
}

    const coupon = await updateCoupon(id, parsed.data);

    return NextResponse.json(coupon);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_COUPON_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { id } = await params;

    const existing = await getCouponById(id);

    if (!existing) {
      return NextResponse.json(
        { message: "Coupon not found" },
        { status: 404 },
      );
    }

    const coupon = await deleteCoupon(id);

    return NextResponse.json(coupon);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_COUPON_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
