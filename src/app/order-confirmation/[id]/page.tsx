"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";

import { useOrderStore } from "@/store/order-store";

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const [hasHydrated, setHasHydrated] = useState(false);

  const order = useOrderStore((state) =>
    state.orders.find((item) => item.id === orderId)
  );

  useEffect(() => {
    let mounted = true;

    const hydrateOrders = async () => {
      await useOrderStore.persist.rehydrate();

      if (mounted) {
        setHasHydrated(true);
      }
    };

    void hydrateOrders();

    return () => {
      mounted = false;
    };
  }, []);

  if (!hasHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-2xl animate-pulse space-y-5">
          <div className="mx-auto h-20 w-20 rounded-full bg-surface-secondary" />
          <div className="mx-auto h-8 w-64 rounded bg-surface-secondary" />
          <div className="h-64 rounded-2xl bg-surface-secondary" />
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-[80vh] flex-col items-center justify-center bg-background px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-secondary">
          <Package size={34} className="text-muted" />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-foreground">
          Order Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            We couldn&apos;t find this order. It may not exist in this
            browser&apos;s saved order history.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover"
        >
          Return to Homepage
          <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:py-16">
      <div className="mx-auto max-w-4xl">

        {/* Success message */}
        <section className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 size={42} className="text-green-600" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            Order Successfully Placed
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Thank You for Shopping!
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
            Your order has been successfully recorded. Thank you
            for choosing PIXORA. We appreciate your business!
          </p>
        </section>

        {/* Order reference */}
        <section className="mt-10 rounded-2xl border border-border bg-surface p-5 text-center sm:p-7">
          <p className="text-xs font-semibold text-muted">
            Your Order Reference
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-primary">
            {order.orderNumber}
          </h2>

          <p className="mt-3 text-xs text-muted">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleString("en-PH", {
              dateStyle: "long",
              timeStyle: "short",
            })}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-bold text-primary">
            <Clock3 size={15} />
            Order Status: {order.status.toUpperCase()}
          </div>
        </section>

        {/* Order information */}
        <div className="mt-7 grid gap-7 lg:grid-cols-2">

          {/* Customer and delivery details */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                <MapPin size={20} />
              </div>

              <div>
                <h2 className="font-extrabold">
                  Delivery Information
                </h2>
                <p className="text-xs text-muted">
                  Your shipping details
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="text-xs text-muted">Customer Name</p>
                <p className="mt-1 font-semibold">
                  {order.customer.firstName}{" "}
                  {order.customer.lastName}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Email Address</p>
                <p className="mt-1 font-semibold">
                  {order.customer.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Phone Number</p>
                <p className="mt-1 font-semibold">
                  {order.customer.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Shipping Address</p>
                <p className="mt-1 font-semibold leading-6">
                  {order.customer.address},{" "}
                  {order.customer.city},{" "}
                  {order.customer.province},{" "}
                  {order.customer.postalCode}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <div className="flex items-center gap-3">
                <Truck size={19} className="text-primary" />

                <div>
                  <p className="text-xs text-muted">Delivery Method</p>
                  <p className="mt-1 text-sm font-bold">
                    {order.deliveryMethod === "standard"
                      ? "Standard Delivery"
                      : "Express Delivery"}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-muted">
                Estimated delivery:{" "}
                {order.deliveryMethod === "standard"
                  ? "3–5 business days"
                  : "1–2 business days"}
              </p>
            </div>
          </section>

          {/* Order summary */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                <ShoppingBag size={20} />
              </div>

              <div>
                <h2 className="font-extrabold">
                  Order Summary
                </h2>
                <p className="text-xs text-muted">
                  Your purchased products
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3"
                >
                  <div
                    role="img"
                    aria-label={item.product.name}
                    className="h-16 w-16 shrink-0 rounded-xl bg-surface-secondary bg-cover bg-center"
                    style={{
                      backgroundImage: `url("${item.product.image}")`,
                    }}
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-xs font-bold">
                      {item.product.name}
                    </h3>

                    <p className="mt-1 text-xs text-muted">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-1 text-sm font-extrabold text-primary">
                      {formatPrice(
                        item.product.price * item.quantity
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-t border-border pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-semibold">
                  {formatPrice(order.subtotal)}
                </span>
              </div>

              {order.totalSavings > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Product Savings</span>
                  <span className="font-semibold text-green-600">
                    -{formatPrice(order.totalSavings)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>
                <span className="font-semibold">
                  {formatPrice(order.shippingFee)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted">Payment Method</span>
                <span className="font-semibold">
                  {order.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : order.paymentMethod === "gcash"
                      ? "GCash"
                      : "Credit / Debit Card"}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
              <span className="font-bold">Total Paid / Due</span>
              <span className="text-2xl font-extrabold text-primary">
                {formatPrice(order.total)}
              </span>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-muted">
              This is a simulated frontend order. No actual payment
              has been collected.
            </p>
          </section>
        </div>

        {/* Payment information */}
        <section className="mt-7 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
          <CreditCard size={20} className="mt-0.5 shrink-0 text-primary" />

          <div>
            <h3 className="text-sm font-bold">
              Payment Information
            </h3>

            <p className="mt-1 text-xs leading-5 text-muted">
              Your selected payment method is{" "}
              <strong>
                {order.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : order.paymentMethod === "gcash"
                    ? "GCash"
                    : "Credit / Debit Card"}
              </strong>
              . This PIXORA demonstration does not process real
              payments.
            </p>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition hover:bg-primary-hover"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/wishlist"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-7 py-4 text-sm font-bold text-foreground transition hover:border-primary hover:text-primary"
          >
            View Wishlist
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          Thank you for choosing PIXORA — Your Marketplace, Your Way.
        </p>
      </div>
    </main>
  );
}
