import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserOrThrow } from "@/lib/auth";
import { getAddresses } from "@/lib/addresses/get-addresses";
import { createAddress } from "@/lib/addresses/create-address";
import { addressSchema } from "@/lib/validations/address";
import { AppError } from "@/lib/errors";
import { formatZodError } from "@/lib/validations/format-zod-error";

export async function GET() {
  try {
    const user = await getCurrentUserOrThrow();
    const addresses = await getAddresses(user.id);

    return NextResponse.json(addresses);
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("GET_ADDRESSES_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUserOrThrow();

    const parsed = addressSchema.safeParse(await request.json());

    if (!parsed.success) {
  return NextResponse.json(
    { message: "Validation failed", errors: formatZodError(parsed.error) },
    { status: 400 },
  );
}

    const address = await createAddress(user.id, parsed.data);

    return NextResponse.json(address, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("CREATE_ADDRESS_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
