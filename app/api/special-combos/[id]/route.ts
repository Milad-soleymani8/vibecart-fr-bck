import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { specialComboCrud } from "@/lib/special-combos/special-combo-crud";
import { updateSpecialComboSchema } from "@/lib/validations/special-combo";
import { formatZodError } from "@/lib/validations/format-zod-error";
import { AppError } from "@/lib/errors";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    await getCurrentAdminOrThrow();
    const { id } = await params;

    const parsed = updateSpecialComboSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const specialCombo = await specialComboCrud.update(id, parsed.data);

    return NextResponse.json(specialCombo);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_SPECIAL_COMBO_ERROR:", error);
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

    const specialCombo = await specialComboCrud.remove(id);

    return NextResponse.json(specialCombo);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_SPECIAL_COMBO_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
