"use client";
import React from "react";
import { Minus, Plus, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCartUI } from "@/contexts/cart-context";
import {
  useCartSummary,
  useUpdateCartItem,
  useRemoveCartItem,
} from "@/hooks/useCart";
import type { CartLineItem } from "@/types/cart";
import Link from "next/link";

/* ------------------------------- Quantity Stepper ------------------------------ */

const QuantityStepper: React.FC<{
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
  disabled?: boolean;
}> = ({ qty, onIncrease, onDecrease, disabled }) => {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <button
        onClick={onDecrease}
        disabled={disabled}
        aria-label="Decrease quantity"
        className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full border border-neutral-300 text-neutral-700 hover:bg-neutral-100 transition-colors shrink-0 disabled:opacity-50"
      >
        <Minus size={12} />
      </button>
      <span className="text-sm text-neutral-900 w-4 text-center tabular-nums">
        {qty}
      </span>
      <button
        onClick={onIncrease}
        disabled={disabled}
        aria-label="Increase quantity"
        className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full border border-neutral-300 text-neutral-700 hover:bg-neutral-100 transition-colors shrink-0 disabled:opacity-50"
      >
        <Plus size={12} />
      </button>
    </div>
  );
};

/* --------------------------------- Cart Row -------------------------------- */

const CartRow: React.FC<{
  item: CartLineItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
  disabled?: boolean;
}> = ({ item, onIncrease, onDecrease, onRemove, disabled }) => {
  const lineTotal = item.unitPrice * item.qty;

  return (
    <div className="relative flex gap-3 sm:gap-4 py-4 sm:py-5 border-b border-neutral-200">
      <img
        src={item.image}
        alt={item.title}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover shrink-0"
      />

      <div className="flex-1 min-w-0 pr-6">
        <p className="pr-2 text-sm sm:text-base font-medium text-neutral-900">
          {item.title}
        </p>
        <p className="mt-0.5 text-xs sm:text-sm text-neutral-500">
          {item.note}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <QuantityStepper
            qty={item.qty}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            disabled={disabled}
          />
          <span className="text-sm sm:text-base font-medium text-neutral-900 shrink-0">
            ${lineTotal.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        onClick={onRemove}
        disabled={disabled}
        aria-label="Remove item"
        className="absolute top-4 sm:top-5 right-0 text-neutral-400 hover:text-neutral-700 transition-colors disabled:opacity-50"
      >
        <X size={16} />
      </button>
    </div>
  );
};

/* --------------------------------- Side Cart -------------------------------- */

const SideCart: React.FC = () => {
  const { isOpen, setOpen } = useCartUI();
  const { lineItems, cartTotal, isLoading } = useCartSummary();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  function handleIncrease(item: CartLineItem) {
    updateItem.mutate({ id: item.id, quantity: item.qty + 1 });
  }

  function handleDecrease(item: CartLineItem) {
    if (item.qty <= 1) return;
    updateItem.mutate({ id: item.id, quantity: item.qty - 1 });
  }

  function handleRemove(item: CartLineItem) {
    removeItem.mutate(item.id);
  }

  const isMutating = updateItem.isPending || removeItem.isPending;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        showCloseButton={false}
        side="right"
        className="min-w-[80vw] sm:w-full sm:min-w-xl p-0 flex flex-col gap-0"
      >
        <SheetHeader className="px-5 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 space-y-0">
          <SheetTitle className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 text-left">
            CART
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6">
          {isLoading ? (
            <p className="py-10 text-center text-sm text-neutral-500">
              Loading...
            </p>
          ) : lineItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">
              Your cart is empty.
            </p>
          ) : (
            lineItems.map((item) => (
              <CartRow
                key={item.id}
                item={item}
                onIncrease={() => handleIncrease(item)}
                onDecrease={() => handleDecrease(item)}
                onRemove={() => handleRemove(item)}
                disabled={isMutating}
              />
            ))
          )}
        </div>

        {lineItems.length > 0 && (
          <div className="px-5 sm:px-6 pt-4 pb-5 sm:pb-6 border-t border-neutral-200">
            <p className="text-xs sm:text-sm text-neutral-500">
              Tax included. Shipping calculated at checkout
            </p>
            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className="mt-3 block w-full text-center rounded-md bg-neutral-900 text-white text-sm sm:text-base font-medium py-3 hover:bg-neutral-800 transition-colors"
            >
              CHECKOUT &mdash; ${cartTotal.toFixed(2)}
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default SideCart;
