import { apiFetch, ApiError } from "./client";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from "@/types/user";
import type { UpdateProfileInput } from "@/lib/validations/profile";
import type { UpdatePasswordInput } from "@/lib/validations/profile";

export function login(payload: LoginPayload) {
  return apiFetch<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function register(payload: RegisterPayload) {
  return apiFetch<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function logout() {
  return apiFetch<{ message: string }>("/api/auth/logout", {
    method: "POST",
  });
}

export async function getMe(): Promise<User | null> {
  try {
    return await apiFetch<User>("/api/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
}
export function updateProfile(payload: UpdateProfileInput) {
  return apiFetch<User>("/api/auth/me", {
    method: "PATCH",
    body: payload,
  });
}

export function updatePassword(payload: UpdatePasswordInput) {
  return apiFetch<{ message: string }>("/api/auth/me", {
    method: "PUT",
    body: payload,
  });
}
