"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

import { useCartStore } from "@/store/cart-store";

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH")}`;

export default function CartPage() {
  const [hasHydrated, setHasHydrated] = useState(false);

  // Cart Store
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  // Restore saved cart data from LocalStorage
  useEffect(() => {
    let mounted = true;

    const hydrateCart = async () => {
      await useCartStore.persist.rehydrate();

      if (mounted) {
        setHasHydrated(true);
      }
    };

    void hydrateCart();

    return () => {
      mounted = false;
    };
  }, []);

  // Calculate cart totals
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  // Loading state while restoring saved cart
  if (!hasHydrated) {
    return (
      <main className="min-h-screen bg-background px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-surface-secondary" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Page Header */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Your Shopping Bag
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-muted">
                Review your selected products before checkout.
              </p>
            </div>

            <span className="text-sm font-semibold text-muted">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-20 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-light">
              <ShoppingBag size={34} className="text-primary" />
            </div>

            <h2 className="text-2xl font-extrabold">
              Your cart is empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              Looks like you haven&apos;t added anything to your shopping cart yet.
              Discover something you&apos;ll love from our marketplace.
            </p>

            <Link
              href="/#products"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover"
            >
              Explore Products
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Cart Items ({items.length})
                </h2>

                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-red-500 transition hover:text-red-600"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-4">
                {items.map((item) => (
                  <article
                    key={item.product.id}
                    className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
                  >
                    {/* Product Image */}
                    <div
                      role="img"
                      aria-label={item.product.name}
                      className="h-28 w-full shrink-0 rounded-xl bg-surface-secondary bg-cover bg-center sm:w-28"
                      style={{
                        backgroundImage: `url("${item.product.image}")`,
                      }}
                    />

                    {/* Product Information */}
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                        {item.product.category}
                      </p>

                      <h3 className="font-bold text-foreground">
                        {item.product.name}
                      </h3>

                      <p className="mt-2 text-sm font-extrabold text-primary">
                        {formatPrice(item.product.price)}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 transition hover:text-red-600"
                      >
                        <Trash2 size={13} />
                        Remove
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="flex h-10 items-center rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease ${item.product.name} quantity`}
                          className="flex h-full w-9 items-center justify-center text-muted transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-8 text-center text-sm font-bold tabular-nums">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          aria-label={`Increase ${item.product.name} quantity`}
                          className="flex h-full w-9 items-center justify-center text-muted transition hover:text-primary"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <p className="text-sm font-extrabold text-foreground">
                        {formatPrice(
                          item.product.price * item.quantity
                        )}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <Link
                href="/#products"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-extrabold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">
                    Subtotal ({totalItems} items)
                  </span>

                  <span className="font-semibold">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted">Shipping</span>

                  <span className="font-semibold text-muted">
                    Calculated at checkout
                  </span>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Subtotal</span>

                    <span className="text-xl font-extrabold text-primary">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-muted">
                    Shipping and any applicable fees will be calculated later.
                  </p>
                </div>
              </div>

              
              <Link
                href="/checkout"
                className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white transition hover:bg-primary-hover"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </Link>

              <p className="mt-2 text-center text-xs text-muted">
                Securely review your order and complete your purchase.
              </p>


              <div className="mt-6 space-y-4 border-t border-border pt-5">
                <div className="flex items-center gap-3">
                  <PackageCheck size={19} className="text-primary" />
                  <span className="text-xs text-muted">
                    Carefully selected products
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck size={19} className="text-primary" />
                  <span className="text-xs text-muted">
                    Simple and convenient shopping experience
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <ShoppingCart size={19} className="text-primary" />
                  <span className="text-xs text-muted">
                    Your cart is saved in this browser
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
