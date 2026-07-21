import { apiFetch } from "./client";
import type { Address, AddressPayload } from "@/types/address";

export function getAddresses() {
  return apiFetch<Address[]>("/api/addresses");
}

export function createAddress(payload: AddressPayload) {
  return apiFetch<Address>("/api/addresses", {
    method: "POST",
    body: payload,
  });
}

export function updateAddress(id: string, payload: Partial<AddressPayload>) {
  return apiFetch<Address>(`/api/addresses/${id}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteAddress(id: string) {
  return apiFetch<Address>(`/api/addresses/${id}`, {
    method: "DELETE",
  });
}