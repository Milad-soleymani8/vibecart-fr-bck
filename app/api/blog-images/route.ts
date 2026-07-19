import { NextRequest, NextResponse } from "next/server";

import { getCurrentAdminOrThrow } from "@/lib/auth";
import { blogImageCrud } from "@/lib/blog-images/blog-image-crud";
import { createBlogImageSchema } from "@/lib/validations/blog-image";
import { formatZodError } from "@/lib/validations/format-zod-error";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const isAdminRequest =
      new URL(request.url).searchParams.get("all") === "true";

    if (isAdminRequest) {
      await getCurrentAdminOrThrow();
      return NextResponse.json(await blogImageCrud.getAll());
    }

    return NextResponse.json(await blogImageCrud.getActive());
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_BLOG_IMAGES_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await getCurrentAdminOrThrow();

    const parsed = createBlogImageSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: formatZodError(parsed.error) },
        { status: 400 },
      );
    }

    const blogImage = await blogImageCrud.create(parsed.data);

    return NextResponse.json(blogImage, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_BLOG_IMAGE_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
