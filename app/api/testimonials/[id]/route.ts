import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { testimonialCrud } from "@/lib/testimonials/testimonial-crud";
import { updateTestimonialSchema } from "@/lib/validations/testimonial";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { id } = await params;

    const parsed = updateTestimonialSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const testimonial = await testimonialCrud.update(id, parsed.data);

    return NextResponse.json(testimonial);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_TESTIMONIAL_ERROR:", error);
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

    const testimonial = await testimonialCrud.remove(id);

    return NextResponse.json(testimonial);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_TESTIMONIAL_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
