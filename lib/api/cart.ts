import { apiFetch } from "./client";
import type {
  Cart,
  AddToCartPayload,
  UpdateCartItemPayload,
} from "@/types/cart";

export function getCart() {
  return apiFetch<Cart>("/api/cart");
}

export function addToCart(payload: AddToCartPayload) {
  return apiFetch<unknown>("/api/cart/items", {
    method: "POST",
    body: payload,
  });
}

export function updateCartItem(itemId: string, payload: UpdateCartItemPayload) {
  return apiFetch<unknown>(`/api/cart/items/${itemId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function removeCartItem(itemId: string) {
  return apiFetch<unknown>(`/api/cart/items/${itemId}`, {
    method: "DELETE",
  });
}

export function clearCart() {
  return apiFetch<unknown>("/api/cart", {
    method: "DELETE",
  });
}
