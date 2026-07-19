"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "@/lib/api/cart";
import type { AddToCartPayload, CartLineItem } from "@/types/cart";

export const cartKeys = {
  all: ["cart"] as const,
};

export function useCartQuery() {
  return useQuery({
    queryKey: cartKeys.all,
    queryFn: getCart,
    staleTime: 30 * 1000,
  });
}

export function useCartSummary() {
  const query = useCartQuery();

  const lineItems: CartLineItem[] = (query.data?.items ?? []).map((item) => ({
    id: item.id,
    image: item.variant.product.images[0]?.image ?? "",
    title: item.variant.product.title,
    note: item.variant.size,
    unitPrice: item.variant.price,
    qty: item.quantity,
    stock: item.variant.stock,
  }));

  const cartCount = lineItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = lineItems.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );

  return { ...query, lineItems, cartCount, cartTotal };
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddToCartPayload) => addToCart(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      updateCartItem(id, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => removeCartItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
  });
}
