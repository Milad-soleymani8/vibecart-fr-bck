import { apiFetch } from "./client";
import type { CrazyDeal } from "@/types/crazy-deal";

export function getActiveCrazyDeals() {
  return apiFetch<CrazyDeal[]>("/api/crazy-deals");
}
