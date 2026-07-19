import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { specialComboCrud } from "@/lib/special-combos/special-combo-crud";
import { createSpecialComboSchema } from "@/lib/validations/special-combo";
import { formatZodError } from "@/lib/validations/format-zod-error";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const isAdminRequest =
      new URL(request.url).searchParams.get("all") === "true";

    if (isAdminRequest) {
      await getCurrentAdminOrThrow();
      return NextResponse.json(await specialComboCrud.getAll());
    }

    return NextResponse.json(await specialComboCrud.getActive());
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_SPECIAL_COMBOS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const parsed = createSpecialComboSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const specialCombo = await specialComboCrud.create(parsed.data);

    return NextResponse.json(specialCombo, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_SPECIAL_COMBO_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
