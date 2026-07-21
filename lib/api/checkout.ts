import { apiFetch } from "./client";
import type { CheckoutPayload, CheckoutResponse } from "@/types/checkout";

export function checkout(payload: CheckoutPayload) {
  return apiFetch<CheckoutResponse>("/api/checkout", {
    method: "POST",
    body: payload,
  });
}
