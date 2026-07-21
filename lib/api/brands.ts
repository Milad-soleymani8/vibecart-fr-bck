import { apiFetch } from "./client";
import type { Brand } from "@/types/brand";

export function getBrands() {
  return apiFetch<Brand[]>("/api/brands");
}
