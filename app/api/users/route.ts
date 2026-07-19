import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getUsers } from "@/lib/users/get-users";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const searchParams = new URL(request.url).searchParams;

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 20, 100);

    const result = await getUsers(page, limit);

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_USERS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
