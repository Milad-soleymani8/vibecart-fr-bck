import { apiFetch } from "./client";
import type { SpecialCombo } from "@/types/special-combo";

export function getActiveSpecialCombos() {
  return apiFetch<SpecialCombo[]>("/api/special-combos");
}
