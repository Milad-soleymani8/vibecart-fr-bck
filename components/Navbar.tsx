"use client";

import {
  Bath,
  BadgePercent,
  ChevronRight,
  Menu,
  Package,
  Palette,
  Search,
  ShoppingBag,
  Smile,
  SprayCan,
  Store,
  ThumbsUp,
  Truck,
  LayoutDashboard,
  User as UserIcon,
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
import { useMenu } from "@/contexts/menu-context";
import { useCartUI } from "@/contexts/cart-context";
import { useCartSummary } from "@/hooks/useCart";
import { useAuthModal } from "@/contexts/auth-modal-context";
import { useMe } from "@/hooks/useAuth";
import { useSearch } from "@/contexts/search-context";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";

const STATIC_NAV_ITEMS = [
  { title: "CRAZY DEALS", link: "/#Crazy-deals" },
  { title: "SHOP ALL", link: "/shop" },
  { title: "BESTSELLERS", link: "/#best-sellers" },
];
const STATIC_MENU_ITEMS: MenuItem[] = [
  { label: "CRAZY DEALS", icon: BadgePercent },
  { label: "SHOP ALL", icon: Store },
  { label: "BESTSELLERS", icon: ThumbsUp },
];

type MenuItem = {
  label: string;
  icon: LucideIcon;
  hasChildren?: boolean;
};

/* -------------------------------- Action Icons ------------------------------- */

function ActionIcons({
  cartCount,
  onCartClick,
  isLoggedIn,
  onAccountClick,
}: {
  cartCount: number;
  onCartClick: () => void;
  isLoggedIn: boolean;
  onAccountClick: () => void;
}) {
  return (
    <div className="flex items-center gap-5 sm:gap-6">
      <button
        type="button"
        aria-label="Account"
        onClick={onAccountClick}
        className="text-foreground transition-opacity hover:opacity-70"
      >
        <UserIcon className="h-5 w-5" strokeWidth={1.5} />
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
function clearHash() {
  if (typeof window !== "undefined" && window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
}
function MobileMenu() {
  const { isOpen, setOpen, closeMenu } = useMenu();
  const { data: categories } = useCategories();

  const featuredCategories = categories ?? [];
  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      {" "}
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
            <UserIcon className="h-6 w-6" strokeWidth={1.5} />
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
            className="w-full rounded-md bg-destructive py-3 text-sm font-medium text-coral-foreground transition-opacity hover:opacity-90"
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
          {STATIC_MENU_ITEMS.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href="#"
              onClick={() => closeMenu()}
              className="flex items-center gap-4 border-b border-border py-4 text-sm font-medium tracking-wide text-foreground transition-colors hover:text-foreground/70"
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
              <span className="flex-1">{label}</span>
            </a>
          ))}

          {featuredCategories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?categories=${category.slug}`}
              onClick={() => {
                clearHash();
                closeMenu();
              }}
              className="flex items-center gap-4 border-b border-border py-4 text-sm font-medium tracking-wide text-foreground transition-colors hover:text-foreground/70"
            >
              <span className="flex-1">{category.name.toUpperCase()}</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted-foreground"
                strokeWidth={1.5}
              />
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export default function Navbar() {
  const { setOpen: setCartOpen } = useCartUI();
  const { cartCount } = useCartSummary();

  const { openAuthModal } = useAuthModal();
  const { data: user } = useMe();

  const isAdmin = user?.role === "ADMIN";

  function handleAccountClick() {
    if (user) {
      window.location.href = "/profile";
    } else {
      openAuthModal("login");
    }
  }

  const { openSearch, setQuery: setSearchQuery } = useSearch();
  const router = useRouter();

  function handleSearchFocus() {
    openSearch();
    setSearchQuery("");
  }

  function handleSearchSubmit(
    e: React.SyntheticEvent<HTMLFormElement>,
    value: string,
  ) {
    e.preventDefault();

    if (!value.trim()) return;
    router.push(`/shop?search=${encodeURIComponent(value.trim())}`);
  }

  const { data: categories } = useCategories();

  const featuredCategories = (categories ?? []).filter(
    (category) => category.isFeatured,
  );
  return (
    <header className="w-full border-b border-border bg-background">
      {/* ===== Desktop top bar (md and up) ===== */}
      <div className="mx-auto hidden max-w-[1400px] grid-cols-3 items-center px-6 py-5 md:grid">
        {/* Left: search */}
        <div className="flex items-center">
          <form
            onSubmit={(e) =>
              handleSearchSubmit(e, (e.target as HTMLFormElement).search.value)
            }
            className="flex w-full max-w-xs items-center gap-2 border-b border-foreground pb-1"
          >
            <Search
              className="h-4 w-4 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <input
              name="search"
              type="search"
              onFocus={handleSearchFocus}
              placeholder="search ..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </form>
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

        {/* Right: admin + account + cart */}
        <div className="flex items-center justify-end gap-3">
          {isAdmin && (
            <Link
              href="/admin"
              title="Admin Panel"
              className="flex items-center justify-center rounded-md p-1.5 text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Admin Panel</span>
            </Link>
          )}
          <ActionIcons
            cartCount={cartCount}
            onCartClick={() => setCartOpen(true)}
            isLoggedIn={!!user}
            onAccountClick={handleAccountClick}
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
        {/* Right: admin + account + cart */}
        <div className="flex items-center justify-end gap-2">
          {isAdmin && (
            <Link
              href="/admin"
              title="Admin Panel"
              className="flex items-center justify-center rounded-md p-1.5 text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Admin Panel</span>
            </Link>
          )}
          <ActionIcons
            cartCount={cartCount}
            onCartClick={() => setCartOpen(true)}
            isLoggedIn={!!user}
            onAccountClick={handleAccountClick}
          />
        </div>
      </div>
      {/* ===== Mobile search bar (below md) ===== */}
      <div className="border-border px-4 py-1 md:hidden">
        <form
          onSubmit={(e) =>
            handleSearchSubmit(e, (e.target as HTMLFormElement).search.value)
          }
          className="flex w-full max-w-xs items-center gap-2 border-b border-foreground pb-1"
        >
          <Search
            className="h-4 w-4 shrink-0 text-foreground"
            aria-hidden="true"
          />
          <input
            name="search"
            type="search"
            onFocus={handleSearchFocus}
            placeholder="search ..."
            aria-label="Search products"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </form>
      </div>
      {/* ===== Desktop nav links (md and up) ===== */}
      <nav
        aria-label="Primary"
        className="hidden border-t border-border md:block"
      >
        <ul className="mx-auto flex max-w-[1400px] items-center justify-center gap-12 px-6 py-3 lg:gap-16 xl:gap-20">
          {STATIC_NAV_ITEMS.map((item) => (
            <li key={item.title}>
              <a
                href={item.link}
                className="relative inline-block text-xs font-medium tracking-wide text-foreground/80 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 after:ease-out hover:text-foreground hover:after:scale-x-100"
              >
                {item.title}
              </a>
            </li>
          ))}
          {featuredCategories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/shop?categories=${category.slug}`}
                onClick={clearHash}
                className="relative inline-block text-xs font-medium tracking-wide text-foreground/80 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 after:ease-out hover:text-foreground hover:after:scale-x-100"
              >
                {category.name.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </nav>{" "}
    </header>
  );
}
