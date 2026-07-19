import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getUserById } from "@/lib/users/get-user-by-id";
import { updateUser } from "@/lib/users/update-user";
import { updateUserSchema } from "@/lib/validations/user";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const admin = await getCurrentAdminOrThrow();
    const { id } = await params;

    const existing = await getUserById(id);

    if (!existing) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const parsed = updateUserSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }
    const user = await updateUser(admin.id, id, parsed.data);

    return NextResponse.json(user);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_USER_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
