"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";

const categories = [
  "All Products",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Watches",
];

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
  activeCategory: string;
  setActiveCategory: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
}

export default function Header({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  cartCount,
  wishlistCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <div className="container-shell">
        {/* Main header */}
        <div className="flex min-h-[82px] items-center justify-between gap-4">
          
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2"
            aria-label="PIXORA homepage"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <ShoppingBag size={22} />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-secondary">
              PIXORA<span className="text-primary">.</span>
            </span>
          </Link>


          {/* Desktop search */}
          <div className="mx-auto hidden w-full max-w-xl md:block">
            <div className="flex h-12 items-center rounded-xl border border-border bg-background px-4 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Search size={19} className="shrink-0 text-muted" />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setActiveCategory("All Products");
                }}
                placeholder="Search for products, brands and more..."
                className="w-full min-w-0 border-0 bg-transparent px-3 text-sm text-foreground outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none placeholder:text-muted"
                aria-label="Search products"
              />

              <span className="hidden shrink-0 text-xs text-muted lg:block">
                Search
              </span>
            </div>
          </div>

          
          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <a
              href="#account"
              className="hidden items-center gap-2 text-sm text-muted transition hover:text-primary lg:flex"
            >
              <UserRound size={21} />
              <span>Account</span>
            </a>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative flex items-center gap-1.5 text-sm text-muted transition hover:text-primary"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart size={22} />
              <span className="hidden lg:inline">Wishlist</span>

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 text-sm text-muted transition hover:text-primary"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <ShoppingCart size={23} />
              <span className="hidden lg:inline">Cart</span>

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-foreground hover:bg-surface-secondary md:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>


        {/* Mobile search */}
        <div className="pb-4 md:hidden">
          <div className="flex h-11 items-center rounded-xl border border-border bg-background px-3">
            <Search size={18} className="text-muted" />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setActiveCategory("All Products");
              }}
              placeholder="Search products..."
              className="w-full min-w-0 border-0 bg-transparent px-3 text-sm outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none"
              aria-label="Search products"
            />
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <nav className="flex flex-col gap-1 border-t border-border py-3 md:hidden">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="rounded-lg px-3 py-3 text-left text-sm hover:bg-primary-light"
              >
                {category}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop category navigation */}
      <div className="hidden border-t border-border md:block">
        <div className="container-shell flex h-12 items-center justify-between">

          <nav className="flex h-full items-center gap-7">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex h-full items-center border-b-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-primary text-primary"
                    : "border-transparent text-muted hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </nav>

          <a
            href="#deals"
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            Today&apos;s Deals
            <ChevronDown size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
