"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartLineItem {
  id: string;
  image: string;
  title: string;
  note: string;
  unitPrice: number;
  qty: number;
}

const initialCartItems: CartLineItem[] = [
  {
    id: "coco-noir",
    image: "/images/products-main/perfume-1.jpg",
    title: "High-End Fragrance Collection for Males",
    note: "Buy More Save More",
    unitPrice: 403.75,
    qty: 4,
  },
  {
    id: "poison-girl",
    image: "/images/products-main/perfume-3.jpg",
    title: "High-End Fragrance Collection for Females",
    note: "Buy More Save More",
    unitPrice: 528.75,
    qty: 4,
  },
];

interface CartContextValue {
  cartItems: CartLineItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setOpen: (open: boolean) => void;
  addItem: (item: CartLineItem) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLineItem[]>(initialCartItems);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const setOpen = useCallback((open: boolean) => setIsOpen(open), []);

  const addItem = useCallback((item: CartLineItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + item.qty } : i,
        );
      }
      return [...prev, item];
    });
    setIsOpen(true);
  }, []);

  const increase = useCallback((id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }, []);

  const decrease = useCallback((id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item,
      ),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isOpen,
        openCart,
        closeCart,
        setOpen,
        addItem,
        increase,
        decrease,
        remove,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
