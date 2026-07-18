import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { AuthError } from "./errors";
import { AppError } from "@/lib/errors";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export type AuthPayload = {
  id: string;
  email: string;
  role: string;
};

export async function createToken(payload: AuthPayload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<AuthPayload> {
  const { payload } = await jwtVerify(token, secret);

  return {
    id: payload.id as string,
    email: payload.email as string,
    role: payload.role as string,
  };
}

export async function getCurrentUserOrThrow() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new AuthError("Please log in to continue.", 401);
  }

  try {
    const payload = await verifyToken(token);

    return {
      id: payload.id as string,
      email: payload.email as string,
      role: payload.role as string,
    };
  } catch (error) {
    cookieStore.delete("token");
    throw new AuthError("Your session has expired. Please log in again.", 401);
  }
}

export async function getCurrentAdminOrThrow() {
  const user = await getCurrentUserOrThrow();

  if (user.role !== "ADMIN") {
    throw new AppError("Forbidden.", 403);
  }

  return user;
}
