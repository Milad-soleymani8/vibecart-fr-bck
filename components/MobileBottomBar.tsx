"use client";

import Link from "next/link";
import { Home, Menu, LayoutGrid, ShoppingBag, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useCartUI } from "@/contexts/cart-context";

import { useMenu } from "@/contexts/menu-context";
import { useAuthModal } from "@/contexts/auth-modal-context";
import { useMe } from "@/hooks/useAuth";
import { useCartSummary } from "@/hooks/useCart";

type BottomBarItem =
  | { type: "link"; label: string; icon: LucideIcon; href: string }
  | { type: "menu"; label: string; icon: LucideIcon }
  | { type: "cart"; label: string; icon: LucideIcon }
  | { type: "account"; label: string; icon: LucideIcon };

const ITEMS: BottomBarItem[] = [
  { type: "link", label: "Home", icon: Home, href: "/" },
  { type: "menu", label: "Menu", icon: Menu },
  { type: "link", label: "Shop", icon: LayoutGrid, href: "/shop" },
  { type: "cart", label: "Cart", icon: ShoppingBag },
  { type: "account", label: "Account", icon: User },
];

const itemClass =
  "relative flex flex-col items-center gap-1 py-2 text-foreground transition-opacity hover:opacity-70";

export default function MobileBottomBar() {
  const { openCart } = useCartUI();
  const { cartCount } = useCartSummary();
  const { openMenu } = useMenu();
  const { openAuthModal } = useAuthModal();
  const { data: user } = useMe();

  function handleAccountClick() {
    if (!user) {
      openAuthModal("login");
    }
  }

  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background md:hidden"
    >
      <ul className="flex items-stretch justify-between px-2">
        {ITEMS.map((item) => {
          const Icon = item.icon;

          if (item.type === "link") {
            return (
              <li key={item.label} className="flex-1">
                <Link href={item.href} className={itemClass}>
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              </li>
            );
          }

          if (item.type === "menu") {
            return (
              <li key={item.label} className="flex-1">
                <button
                  type="button"
                  onClick={openMenu}
                  aria-label="Open menu"
                  className={`w-full cursor-pointer ${itemClass}`}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              </li>
            );
          }

          if (item.type === "cart") {
            return (
              <li key={item.label} className="flex-1">
                <button
                  type="button"
                  onClick={openCart}
                  aria-label="Open cart"
                  className={`w-full cursor-pointer ${itemClass}`}
                >
                  <span className="relative">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    {cartCount > 0 && (
                      <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background">
                        {cartCount}
                      </span>
                    )}
                  </span>
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              </li>
            );
          }

          // item.type === "account"
          if (user) {
            return (
              <li key={item.label} className="flex-1">
                <Link href="/profile" className={itemClass}>
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              </li>
            );
          }

          return (
            <li key={item.label} className="flex-1">
              <button
                type="button"
                onClick={handleAccountClick}
                aria-label="Account"
                className={`w-full cursor-pointer ${itemClass}`}
              >
                <Icon
                  className="h-5 w-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
