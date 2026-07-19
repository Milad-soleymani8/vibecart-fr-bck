import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getAddressById } from "@/lib/addresses/get-address-by-id";
import { updateAddress } from "@/lib/addresses/update-address";
import { deleteAddress } from "@/lib/addresses/delete-address";
import { updateAddressSchema } from "@/lib/validations/address";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { id } = await params;

    const existing = await getAddressById(id);

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json(
        { message: "Address not found" },
        { status: 404 },
      );
    }

    const parsed = updateAddressSchema.safeParse(await request.json());

    if (!parsed.success) {
  return NextResponse.json(
    { message: "Validation failed", errors: formatZodError(parsed.error) },
    { status: 400 },
  );
}

    const address = await updateAddress(user.id, id, parsed.data);

    return NextResponse.json(address);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("UPDATE_ADDRESS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getCurrentUserOrThrow();
    const { id } = await params;

    const existing = await getAddressById(id);

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json(
        { message: "Address not found" },
        { status: 404 },
      );
    }

    const address = await deleteAddress(id);

    return NextResponse.json(address);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("DELETE_ADDRESS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
