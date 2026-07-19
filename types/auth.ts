// lib/api/auth.ts
import { apiFetch } from "./user";
import type {
  AuthResponse,
  MeResponse,
  LoginPayload,
  RegisterPayload,
} from "@/types/user";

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

export function getMe() {
  return apiFetch<MeResponse>("/api/auth/me");
}
