import { apiFetch } from "./client";
import type { User } from "@/types/user";

export interface UserListResponse {
  data: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function getUsers(page = 1, limit = 20) {
  return apiFetch<UserListResponse>(`/api/users?page=${page}&limit=${limit}`);
}

export function updateUser(
  id: string,
  data: { role?: string; isActive?: boolean },
) {
  return apiFetch<User>(`/api/users/${id}`, { method: "PATCH", body: data });
}
