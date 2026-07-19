import { NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { getDashboardStats } from "@/lib/admin/get-dashboard-stats";
import { AppError } from "@/lib/errors";

export async function GET() {
  try {
    await getCurrentAdminOrThrow();

    const stats = await getDashboardStats();

    return NextResponse.json(stats);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_DASHBOARD_STATS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
