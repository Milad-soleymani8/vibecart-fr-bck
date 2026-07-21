import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getCurrentUserOrThrow } from "@/lib/auth";
import { AppError } from "@/lib/errors";
import { NextRequest } from "next/server";

import { updateProfile } from "@/lib/profile/update-profile";
import { formatZodError } from "@/lib/validations/format-zod-error";
import {
  updateProfileSchema,
  updatePasswordSchema,
} from "@/lib/validations/profile";

import { changePassword } from "@/lib/profile/change-password";
export async function GET() {
  try {
    const currentUser = await getCurrentUserOrThrow();

    const user = await prisma.user.findUnique({
      where: { id: currentUser.id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        avatar: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("ME_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
export async function PATCH(request: NextRequest) {
  try {
    const currentUser = await getCurrentUserOrThrow();

    const parsed = updateProfileSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: formatZodError(parsed.error),
        },
        {
          status: 400,
        },
      );
    }

    const user = await updateProfile(currentUser.id, parsed.data);

    return NextResponse.json(user);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        {
          message: error.message,
        },
        {
          status: error.status,
        },
      );
    }

    console.error("UPDATE_PROFILE_ERROR:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const currentUser = await getCurrentUserOrThrow();

    const parsed = updatePasswordSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: formatZodError(parsed.error),
        },
        {
          status: 400,
        },
      );
    }

    const result = await changePassword(currentUser.id, parsed.data);

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        {
          message: error.message,
        },
        {
          status: error.status,
        },
      );
    }

    console.error("CHANGE_PASSWORD_ERROR:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
