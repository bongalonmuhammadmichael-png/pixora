"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

export default function WishlistPage() {
  const [hasHydrated, setHasHydrated] = useState(false);

  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );
  const clearWishlist = useWishlistStore(
    (state) => state.clearWishlist
  );

  const addToCart = useCartStore((state) => state.addToCart);

  // Manually hydrate the wishlist and cart stores.
  useEffect(() => {
    let mounted = true;

    const hydrateStores = async () => {
      await Promise.all([
        useWishlistStore.persist.rehydrate(),
        useCartStore.persist.rehydrate(),
      ]);

      if (mounted) {
        setHasHydrated(true);
      }
    };

    void hydrateStores();

    return () => {
      mounted = false;
    };
  }, []);

  // Match saved product IDs with the actual product data.
  const savedProducts = useMemo(
    () => products.filter((product) => wishlistItems.includes(product.id)),
    [wishlistItems]
  );

  if (!hasHydrated) {
    return (
      <main className="container-shell min-h-[70vh] py-12">
        <div className="animate-pulse">
          <div className="h-8 w-56 rounded-lg bg-surface-secondary" />
          <div className="mt-3 h-4 w-80 max-w-full rounded bg-surface-secondary" />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-border"
              >
                <div className="aspect-square bg-surface-secondary" />
                <div className="space-y-3 p-4">
                  <div className="h-3 w-20 rounded bg-surface-secondary" />
                  <div className="h-4 w-full rounded bg-surface-secondary" />
                  <div className="h-9 w-full rounded bg-surface-secondary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container-shell min-h-[70vh] py-8 sm:py-12">

      {/* Page heading */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
              <Heart size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                My Wishlist
              </h1>

              <p className="mt-1 text-sm text-muted">
                Your favorite products, all in one place.
              </p>
            </div>
          </div>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted">
              {savedProducts.length}{" "}
              {savedProducts.length === 1 ? "product" : "products"} saved
            </span>

            <button
              type="button"
              onClick={clearWishlist}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted transition hover:border-red-200 hover:text-red-500"
            >
              <Trash2 size={15} />
              Clear Wishlist
            </button>
          </div>
        )}
      </div>

      {/* Wishlist content */}
      {savedProducts.length === 0 ? (
        <section className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center sm:py-20">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-light text-primary">
            <Heart size={36} />
          </div>

          <h2 className="mt-6 text-xl font-bold text-foreground">
            Your wishlist is empty
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            You haven&apos;t saved any products yet. Explore our marketplace
            and add your favorite items to your wishlist.
          </p>

          <Link
            href="/#products"
            className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary-hover"
          >
            <ShoppingBag size={17} />
            Explore Products
          </Link>
        </section>
      ) : (
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">
              Saved Products
            </h2>

            <span className="text-xs text-muted">
              Your personal collection
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={true}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>
      )}

      {/* Bottom reassurance */}
      {savedProducts.length > 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-surface-secondary px-5 py-4 text-center text-xs text-muted">
          <Heart size={16} className="text-primary" />
          Your wishlist is saved automatically in this browser.
        </div>
      )}
    </main>
  );
}
