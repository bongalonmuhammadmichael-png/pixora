"use client";

import { useRouter } from "next/navigation";
import { useOrderStore } from "@/store/order-store";
import type { Order } from "@/types/order";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CreditCard,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  UserRound,
  Zap,
} from "lucide-react";

import { useCartStore } from "@/store/cart-store";

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH")}`;

interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
}

const initialCustomerDetails: CustomerDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
};

export default function CheckoutPage() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [customer, setCustomer] = useState<CustomerDetails>(
    initialCustomerDetails
  );
  const [deliveryMethod, setDeliveryMethod] = useState<
    "standard" | "express"
    >("standard");

    const [paymentMethod, setPaymentMethod] = useState<
    "cod" | "gcash" | "card"
    >("cod");

    const router = useRouter();

    const addOrder = useOrderStore((state) => state.addOrder);
    const clearCart = useCartStore((state) => state.clearCart);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderError, setOrderError] = useState("");
    const submissionGuard = useRef(false);

  const items = useCartStore((state) => state.items);

  const subtotal = useMemo(
    () =>
        items.reduce(
        (total, item) =>
            total + item.product.price * item.quantity,
        0
        ),
    [items]
    );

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

  const totalSavings = useMemo(
    () =>
        items.reduce(
        (total, item) =>
            total +
            Math.max(0, item.product.oldPrice - item.product.price) *
            item.quantity,
        0
        ),
    [items]
    );

  const shippingFee = deliveryMethod === "standard" ? 80 : 150;
  
  const total = subtotal + shippingFee;

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const updateCustomer = (
    field: keyof CustomerDetails,
    value: string
  ) => {
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }));
  };



const handlePlaceOrder = () => {
  setOrderError("");

  if (submissionGuard.current) return;

  submissionGuard.current = true;

  // Validate required customer information.
  const requiredFields: (keyof CustomerDetails)[] = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "address",
    "city",
    "province",
    "postalCode",
  ];

  const hasMissingFields = requiredFields.some(
    (field) => !customer[field].trim()
  );

  if (hasMissingFields) {
    setOrderError(
      "Please complete all customer and shipping information."
    );
    return;
  }

  // Validate email format.
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    customer.email.trim()
  );

  if (!emailIsValid) {
    setOrderError("Please enter a valid email address.");
    return;
  }

  // Validate phone number.
  const phoneDigits = customer.phone.replace(/\D/g, "");

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    setOrderError("Please enter a valid phone number.");
    return;
  }

  setIsSubmitting(true);

  try {
    const orderId = crypto.randomUUID();

    const orderNumber = `PIX-${Date.now()
      .toString()
      .slice(-8)}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      createdAt: new Date().toISOString(),

      customer: {
        firstName: customer.firstName.trim(),
        lastName: customer.lastName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        province: customer.province.trim(),
        postalCode: customer.postalCode.trim(),
      },

      items: items.map((item) => ({
        product: { ...item.product },
        quantity: item.quantity,
      })),

      deliveryMethod,
      paymentMethod,

      subtotal,
      totalSavings,
      shippingFee,
      total,

      status: "placed",
    };

    // Save the order before clearing the cart.
    addOrder(newOrder);

    // Clear the cart after saving.
    clearCart();

    // Navigate to the order confirmation page.
    router.push(`/order-confirmation/${orderId}`);
    } catch {
      submissionGuard.current = false;
      setOrderError(
        "We couldn't place your order. Please try again."
      );
      setIsSubmitting(false);
    }
    };


  if (!hasHydrated) {
    return (
      <main className="min-h-screen bg-background px-4 py-16">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-8 w-56 rounded bg-surface-secondary" />
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="h-96 rounded-2xl bg-surface-secondary lg:col-span-2" />
            <div className="h-96 rounded-2xl bg-surface-secondary" />
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-light">
          <ShoppingBag size={34} className="text-primary" />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-foreground">
          Your cart is empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          Add some products to your shopping cart before proceeding
          to checkout.
        </p>

        <Link
          href="/#products"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover"
        >
          Explore Products
          <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Checkout heading */}
      <section className="border-b border-border bg-surface">
        <div className="container-shell py-9 sm:py-12">
          <Link
            href="/cart"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Return to Cart
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Secure Checkout
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-2 text-sm text-muted">
            Provide your information to continue with your purchase.
          </p>
        </div>
      </section>

      {/* Checkout content */}
      <section className="container-shell py-10">
        <div className="grid items-start gap-8 lg:grid-cols-3">

          {/* Customer information */}
          <div className="space-y-7 lg:col-span-2">

            {/* Personal details */}
            <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <UserRound size={20} />
                </div>

                <div>
                  <h2 className="font-extrabold">
                    Customer Information
                  </h2>
                  <p className="text-xs text-muted">
                    Your contact details
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="First Name"
                  value={customer.firstName}
                  onChange={(value) =>
                    updateCustomer("firstName", value)
                  }
                  placeholder="Enter first name"
                  required
                />

                <FormField
                  label="Last Name"
                  value={customer.lastName}
                  onChange={(value) =>
                    updateCustomer("lastName", value)
                  }
                  placeholder="Enter last name"
                  required
                />

                <FormField
                  label="Email Address"
                  value={customer.email}
                  onChange={(value) =>
                    updateCustomer("email", value)
                  }
                  placeholder="you@example.com"
                  type="email"
                  required
                />

                <FormField
                  label="Phone Number"
                  value={customer.phone}
                  onChange={(value) =>
                    updateCustomer("phone", value)
                  }
                  placeholder="09XX XXX XXXX"
                  type="tel"
                  required
                />
              </div>
            </section>

            {/* Shipping address */}
            <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2 className="font-extrabold">
                    Shipping Address
                  </h2>
                  <p className="text-xs text-muted">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <FormField
                  label="Street Address"
                  value={customer.address}
                  onChange={(value) =>
                    updateCustomer("address", value)
                  }
                  placeholder="House number, street and barangay"
                  required
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="City / Municipality"
                    value={customer.city}
                    onChange={(value) =>
                      updateCustomer("city", value)
                    }
                    placeholder="Enter your city"
                    required
                  />

                  <FormField
                    label="Province"
                    value={customer.province}
                    onChange={(value) =>
                      updateCustomer("province", value)
                    }
                    placeholder="Enter your province"
                    required
                  />

                  <FormField
                    label="Postal Code"
                    value={customer.postalCode}
                    onChange={(value) =>
                      updateCustomer("postalCode", value)
                    }
                    placeholder="Enter postal code"
                    required
                  />
                </div>
              </div>
            </section>

            
{/* Delivery method */}
<section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
  <div className="mb-6 flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
      <Truck size={20} />
    </div>

    <div>
      <h2 className="font-extrabold">
        Delivery Method
      </h2>
      <p className="text-xs text-muted">
        Choose how you would like to receive your order.
      </p>
    </div>
  </div>

  <div className="grid gap-4 sm:grid-cols-2">
    {/* Standard delivery */}
    <button
      type="button"
      onClick={() => setDeliveryMethod("standard")}
      aria-pressed={deliveryMethod === "standard"}
      className={`rounded-xl border-2 p-4 text-left transition ${
        deliveryMethod === "standard"
          ? "border-primary bg-primary-light/40"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary text-primary">
          <Truck size={21} />
        </div>

        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
            deliveryMethod === "standard"
              ? "border-primary bg-primary"
              : "border-border"
          }`}
        >
          {deliveryMethod === "standard" && (
            <span className="h-2 w-2 rounded-full bg-white" />
          )}
        </span>
      </div>

      <h3 className="mt-4 text-sm font-bold">
        Standard Delivery
      </h3>

      <p className="mt-1 text-xs text-muted">
        Estimated 3–5 business days
      </p>

      <p className="mt-3 text-lg font-extrabold text-primary">
        ₱80.00
      </p>
    </button>

    {/* Express delivery */}
    <button
      type="button"
      onClick={() => setDeliveryMethod("express")}
      aria-pressed={deliveryMethod === "express"}
      className={`rounded-xl border-2 p-4 text-left transition ${
        deliveryMethod === "express"
          ? "border-primary bg-primary-light/40"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary text-primary">
          <Zap size={21} />
        </div>

        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
            deliveryMethod === "express"
              ? "border-primary bg-primary"
              : "border-border"
          }`}
        >
          {deliveryMethod === "express" && (
            <span className="h-2 w-2 rounded-full bg-white" />
          )}
        </span>
      </div>

      <h3 className="mt-4 text-sm font-bold">
        Express Delivery
      </h3>

      <p className="mt-1 text-xs text-muted">
        Estimated 1–2 business days
      </p>

      <p className="mt-3 text-lg font-extrabold text-primary">
        ₱150.00
      </p>
    </button>
  </div>
</section>

            
{/* Payment method */}
<section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
  <div className="mb-6 flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
      <CreditCard size={20} />
    </div>

    <div>
      <h2 className="font-extrabold">
        Payment Method
      </h2>
      <p className="text-xs text-muted">
        Select your preferred payment option.
      </p>
    </div>
  </div>

  <div className="space-y-3">

    {/* Cash on Delivery */}
    <button
      type="button"
      onClick={() => setPaymentMethod("cod")}
      aria-pressed={paymentMethod === "cod"}
      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
        paymentMethod === "cod"
          ? "border-primary bg-primary-light/40"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-primary">
        <Banknote size={23} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold">
          Cash on Delivery
        </h3>
        <p className="mt-1 text-xs text-muted">
          Pay in cash when your order arrives.
        </p>
      </div>

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          paymentMethod === "cod"
            ? "border-primary bg-primary"
            : "border-border"
        }`}
      >
        {paymentMethod === "cod" && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
      </span>
    </button>

    {/* GCash */}
    <button
      type="button"
      onClick={() => setPaymentMethod("gcash")}
      aria-pressed={paymentMethod === "gcash"}
      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
        paymentMethod === "gcash"
          ? "border-primary bg-primary-light/40"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-primary">
        <Smartphone size={23} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold">
          GCash
        </h3>
        <p className="mt-1 text-xs text-muted">
          Simulated e-wallet payment.
        </p>
      </div>

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          paymentMethod === "gcash"
            ? "border-primary bg-primary"
            : "border-border"
        }`}
      >
        {paymentMethod === "gcash" && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
      </span>
    </button>

    {/* Credit or Debit Card */}
    <button
      type="button"
      onClick={() => setPaymentMethod("card")}
      aria-pressed={paymentMethod === "card"}
      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
        paymentMethod === "card"
          ? "border-primary bg-primary-light/40"
          : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-primary">
        <CreditCard size={23} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold">
          Credit / Debit Card
        </h3>
        <p className="mt-1 text-xs text-muted">
          Simulated card payment.
        </p>
      </div>

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          paymentMethod === "card"
            ? "border-primary bg-primary"
            : "border-border"
        }`}
      >
        {paymentMethod === "card" && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
      </span>
    </button>

  </div>

            {/* Selected payment information */}
            <div className="mt-5 rounded-xl bg-primary-light/50 p-4">
                <p className="text-xs font-bold text-primary">
                Selected Payment
                </p>

                <p className="mt-1 text-sm font-semibold text-foreground">
                {paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : paymentMethod === "gcash"
                    ? "GCash"
                    : "Credit / Debit Card"}
                </p>

                <p className="mt-1 text-xs leading-5 text-muted">
                {paymentMethod === "cod"
                    ? "Your simulated order will be marked as Cash on Delivery."
                    : paymentMethod === "gcash"
                    ? "This is a demonstration only. No actual GCash transaction will occur."
                    : "This is a demonstration only. Do not enter real card information."}
                </p>
            </div>
            </section>

          </div>

          {/* Order summary */}
          
{/* Refined order summary */}
<aside className="h-fit rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:sticky lg:top-6">

  {/* Heading */}
  <div className="flex items-center justify-between">
    <div>
      <h2 className="text-lg font-extrabold">
        Order Summary
      </h2>

      <p className="mt-1 text-xs text-muted">
        Review your purchase before placing your order.
      </p>
    </div>

    <span className="rounded-lg bg-primary-light px-3 py-1.5 text-xs font-bold text-primary">
      {totalItems} {totalItems === 1 ? "Item" : "Items"}
    </span>
  </div>

  {/* Product list */}
  <div className="mt-6 max-h-80 space-y-4 overflow-y-auto">
    {items.map((item) => (
      <div
        key={item.product.id}
        className="flex gap-3"
      >
        <div
          role="img"
          aria-label={item.product.name}
          className="h-[68px] w-[68px] shrink-0 rounded-xl bg-surface-secondary bg-cover bg-center"
          style={{
            backgroundImage: `url("${item.product.image}")`,
          }}
        />

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-xs font-bold text-foreground">
            {item.product.name}
          </h3>

          <p className="mt-1 text-xs text-muted">
            Quantity: {item.quantity}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-primary">
              {formatPrice(item.product.price * item.quantity)}
            </span>

            {item.product.oldPrice > item.product.price && (
              <span className="text-xs text-muted line-through">
                {formatPrice(item.product.oldPrice * item.quantity)}
              </span>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* Edit cart */}
  <Link
    href="/cart"
    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary transition hover:text-primary-hover"
  >
    <ArrowLeft size={14} />
    Edit Shopping Cart
  </Link>

  {/* Price breakdown */}
  <div className="mt-6 space-y-4 border-t border-border pt-5">

    <div className="flex justify-between text-sm">
      <span className="text-muted">
        Subtotal
      </span>

      <span className="font-semibold">
        {formatPrice(subtotal)}
      </span>
    </div>

    {totalSavings > 0 && (
      <div className="flex justify-between text-sm">
        <span className="text-muted">
          Product Savings
        </span>

        <span className="font-semibold text-green-600">
          -{formatPrice(totalSavings)}
        </span>
      </div>
    )}

    <div className="flex justify-between text-sm">
      <span className="text-muted">
        {deliveryMethod === "standard"
          ? "Standard Delivery"
          : "Express Delivery"}
      </span>

      <span className="font-semibold">
        {formatPrice(shippingFee)}
      </span>
    </div>

  </div>

  {/* Delivery and payment information */}
    <div className="mt-5 space-y-3 rounded-xl bg-surface-secondary p-4">

        <div className="flex justify-between gap-3 text-xs">
        <span className="text-muted">
            Delivery
        </span>

        <span className="text-right font-semibold">
            {deliveryMethod === "standard"
            ? "3–5 business days"
            : "1–2 business days"}
        </span>
        </div>

        <div className="flex justify-between gap-3 text-xs">
        <span className="text-muted">
            Payment
        </span>

        <span className="text-right font-semibold">
            {paymentMethod === "cod"
            ? "Cash on Delivery"
            : paymentMethod === "gcash"
                ? "GCash"
                : "Credit / Debit Card"}
        </span>
        </div>

    </div>

    {/* Final total */}
    <div className="mt-5 border-t border-border pt-5">
        <div className="flex items-center justify-between gap-3">
        <span className="font-bold">
            Total Amount
        </span>

        <span className="text-2xl font-extrabold text-primary">
            {formatPrice(total)}
        </span>
        </div>

        <p className="mt-2 text-right text-[11px] text-muted">
        Including selected delivery fee
        </p>
    </div>

    {/* Security information */}
    <div className="mt-6 flex items-start gap-3 rounded-xl bg-primary-light p-4">
        <ShieldCheck
        size={19}
        className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-muted">
        Your shopping information is handled locally in this
        frontend marketplace demonstration. No real payment
        is processed.
        </p>
    </div>


    {orderError && (
    <p
        role="alert"
        className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600"
    >
        {orderError}
    </p>
    )}

    <button
    type="button"
    onClick={handlePlaceOrder}
    disabled={isSubmitting || items.length === 0}
    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-bold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
    >
    {isSubmitting ? "Placing Your Order..." : "Place Order"}
    {!isSubmitting && <ArrowRight size={18} />}
    </button>

    <p className="mt-3 text-center text-[11px] text-muted">
    By placing your order, you confirm that your information is correct.
    </p>


    </aside>

        </div>
      </section>
    </main>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: FormFieldProps) {
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold text-foreground"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
      />
    </div>
  );
}
