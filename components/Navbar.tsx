"use client";

import {
  Bath,
  BadgePercent,
  ChevronRight,
  Menu,
  Minus,
  Package,
  Palette,
  Plus,
  Search,
  ShoppingBag,
  Smile,
  SprayCan,
  Store,
  ThumbsUp,
  Truck,
  User,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart, type CartLineItem } from "@/contexts/cart-context";
import { useMenu } from "@/contexts/menu-context";

const NAV_LINKS = [
  "CRAZY DEALS",
  "SHOP ALL",
  "BESTSELLERS",
  "PERFUMES",
  "BATH & BODY",
  "MAKEUP",
  "SKINCARE",
];

type MenuItem = {
  label: string;
  icon: LucideIcon;
  hasChildren?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
  { label: "CRAZY DEALS", icon: BadgePercent },
  { label: "SHOP ALL", icon: Store },
  { label: "BESTSELLERS", icon: ThumbsUp },
  { label: "PERFUMES", icon: SprayCan, hasChildren: true },
  { label: "BATH & BODY", icon: Bath, hasChildren: true },
  { label: "MAKEUP", icon: Palette },
  { label: "SKINCARE", icon: Smile, hasChildren: true },
];

/* ------------------------------ Quantity Stepper ----------------------------- */

function QuantityStepper({
  qty,
  onIncrease,
  onDecrease,
}: {
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted sm:h-7 sm:w-7"
      >
        <Minus className="h-3 w-3" strokeWidth={1.75} />
      </button>
      <span className="w-4 text-center text-sm tabular-nums text-foreground">
        {qty}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted sm:h-7 sm:w-7"
      >
        <Plus className="h-3 w-3" strokeWidth={1.75} />
      </button>
    </div>
  );
}

/* --------------------------------- Cart Row -------------------------------- */

function CartRow({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  item: CartLineItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}) {
  const lineTotal = item.unitPrice * item.qty;

  return (
    <div className="relative flex gap-3 border-b border-border py-4 sm:gap-4 sm:py-5">
      <img
        src={item.image}
        alt={item.title}
        className="h-16 w-16 shrink-0 rounded-md object-cover sm:h-20 sm:w-20"
      />

      <div className="min-w-0 flex-1 pr-6">
        <p className="truncate pr-2 text-sm font-medium text-foreground sm:text-base">
          {item.title}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
          {item.note}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <QuantityStepper
            qty={item.qty}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
          <span className="shrink-0 text-sm font-medium text-foreground sm:text-base">
            ${lineTotal.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove item"
        className="absolute right-0 top-4 text-muted-foreground transition-colors hover:text-foreground sm:top-5"
      >
        <X className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}

/* --------------------------------- Cart Sheet -------------------------------- */

function CartSheet({
  open,
  onOpenChange,
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cartItems: CartLineItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-[90vw] max-w-none flex-col gap-0 overflow-y-auto p-0 sm:max-w-xl"
      >
        <SheetHeader className="space-y-0 border-b border-border px-5 pb-4 pt-6 sm:px-6">
          <SheetTitle className="text-left font-serif text-xl font-bold tracking-wide text-foreground sm:text-2xl">
            CART
          </SheetTitle>
          <SheetDescription className="sr-only">
            Items in your shopping cart
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6">
          {cartItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Your cart is empty.
            </p>
          ) : (
            cartItems.map((item) => (
              <CartRow
                key={item.id}
                item={item}
                onIncrease={() => onIncrease(item.id)}
                onDecrease={() => onDecrease(item.id)}
                onRemove={() => onRemove(item.id)}
              />
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Tax included. Shipping calculated at checkout
            </p>
            <button
              type="button"
              onClick={() => {
                // handle checkout navigation here
              }}
              className="mt-3 w-full rounded-md bg-foreground py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:text-base"
            >
              CHECKOUT &mdash; ${cartTotal.toFixed(2)}
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* -------------------------------- Action Icons ------------------------------- */

function ActionIcons({
  cartCount,
  onCartClick,
}: {
  cartCount: number;
  onCartClick: () => void;
}) {
  return (
    <div className="flex items-center gap-5 sm:gap-6">
      <button
        type="button"
        aria-label="Account"
        className="text-foreground transition-opacity hover:opacity-70"
      >
        <User className="h-5 w-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label="Cart"
        onClick={onCartClick}
        className="relative cursor-pointer text-foreground transition-opacity hover:opacity-70"
      >
        <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
        <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background">
          {cartCount}
        </span>
      </button>
    </div>
  );
}

function MobileMenu() {
  const { isOpen, setOpen, closeMenu } = useMenu();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Open menu"
            className="cursor-pointer text-foreground transition-opacity hover:opacity-70"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        }
      ></SheetTrigger>

      <SheetContent
        side="left"
        className="w-[85%] max-w-sm gap-0 overflow-y-auto p-0"
      >
        {/* Header */}
        <SheetHeader className="flex-row items-center gap-3 space-y-0 px-5 pt-6 pb-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border">
            <User className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <div className="flex flex-col text-left">
            <SheetTitle className="text-base font-bold leading-tight text-foreground">
              Download our app
            </SheetTitle>
            <SheetDescription className="text-sm leading-tight">
              and get 10% off!
            </SheetDescription>
          </div>
        </SheetHeader>

        {/* Download App button */}
        <div className="px-5">
          <button
            type="button"
            className="w-full rounded-md bg-coral py-3 text-sm font-medium text-coral-foreground transition-opacity hover:opacity-90"
          >
            Download App
          </button>
        </div>

        {/* Orders + Track */}
        <div className="grid grid-cols-2 gap-4 px-5 py-5">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-md bg-muted py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
          >
            <Package className="h-4 w-4" strokeWidth={1.5} />
            My Orders
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-md bg-muted py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
          >
            <Truck className="h-4 w-4" strokeWidth={1.5} />
            Track Order
          </button>
        </div>

        {/* Category list */}
        <nav aria-label="Mobile" className="flex flex-col px-5 pb-6">
          {MENU_ITEMS.map(({ label, icon: Icon, hasChildren }) => (
            <a
              key={label}
              href="#"
              onClick={() => closeMenu()}
              className="flex items-center gap-4 border-b border-border py-4 text-sm font-medium tracking-wide text-foreground transition-colors hover:text-foreground/70"
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
              <span className="flex-1">{label}</span>
              {hasChildren && (
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  strokeWidth={1.5}
                />
              )}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export default function Navbar() {
  const {
    cartItems,
    isOpen: cartOpen,
    setOpen: setCartOpen,
    cartCount,
    increase,
    decrease,
    remove,
  } = useCart();

  return (
    <header className="w-full border-b border-border bg-background">
      {/* ===== Desktop top bar (md and up) ===== */}
      <div className="mx-auto hidden max-w-[1400px] grid-cols-3 items-center px-6 py-5 md:grid">
        {/* Left: search */}
        <div className="flex items-center">
          <label className="flex w-full max-w-xs items-center gap-2 border-b border-foreground pb-1">
            <Search
              className="h-4 w-4 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="search ..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </label>
        </div>

        {/* Center: logo */}
        <div className="flex justify-center">
          <a
            href="/"
            className="font-serif text-2xl font-bold tracking-wide text-foreground"
          >
            VIBECART
          </a>
        </div>

        {/* Right: account + cart */}
        <div className="flex items-center justify-end">
          <ActionIcons
            cartCount={cartCount}
            onCartClick={() => setCartOpen(true)}
          />
        </div>
      </div>

      {/* ===== Mobile top bar (below md) ===== */}
      <div className="grid grid-cols-3 items-center px-4 py-4 md:hidden">
        {/* Left: hamburger + sheet */}
        <div className="flex items-center">
          <MobileMenu />
        </div>

        {/* Center: logo */}
        <div className="flex justify-center">
          <a
            href="/"
            className="font-serif text-xl font-bold tracking-wide text-foreground"
          >
            VIBECART
          </a>
        </div>

        {/* Right: account + cart */}
        <div className="flex items-center justify-end">
          <ActionIcons
            cartCount={cartCount}
            onCartClick={() => setCartOpen(true)}
          />
        </div>
      </div>

      {/* ===== Mobile search bar (below md) ===== */}
      <div className="border-border px-4 py-1 md:hidden">
        <label className="flex w-full items-center gap-2 border-b border-foreground pb-1">
          <Search
            className="h-4 w-4 shrink-0 text-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="search for your favorite products ..."
            aria-label="Search products"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </label>
      </div>

      {/* ===== Desktop nav links (md and up) ===== */}
      <nav
        aria-label="Primary"
        className="hidden border-t border-border md:block"
      >
        <ul className="mx-auto flex max-w-[1400px] items-center justify-center gap-12 px-6 py-3 lg:gap-16 xl:gap-20">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="relative inline-block text-xs font-medium tracking-wide text-foreground/80 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 after:ease-out hover:text-foreground hover:after:scale-x-100"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ===== Side cart sheet ===== */}
      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cartItems={cartItems}
        onIncrease={increase}
        onDecrease={decrease}
        onRemove={remove}
      />
    </header>
  );
}
