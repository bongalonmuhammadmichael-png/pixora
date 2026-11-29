"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import { useParams } from "next/navigation";
import {
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";

import { products } from "@/data/products";
import ProductGallery from "@/components/products/ProductGallery";
import ProductCard from "@/components/products/ProductCard";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH")}`;

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");

  const [quantity, setQuantity] = useState(1);
  const [hasHydrated, setHasHydrated] = useState(false);

  const productId = Number(params.id);

  const product = useMemo(
    () =>
      Number.isInteger(productId) && productId > 0
        ? products.find((item) => item.id === productId)
        : undefined,
    [productId]
  );

  const cartItems = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);

  const wishlist = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isWishlisted = product
    ? wishlist.includes(product.id)
    : false;

  // Hydrate persisted stores before displaying their saved state.
  useEffect(() => {
    let mounted = true;

    const hydrateStores = async () => {
      await Promise.all([
        useCartStore.persist.rehydrate(),
        useWishlistStore.persist.rehydrate(),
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

  const relatedProducts = useMemo(
    () =>
      product
        ? products.filter(
            (item) =>
              item.category === product.category &&
              item.id !== product.id
          )
        : [],
    [product]
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const pageHeader = (
    <>
      <AnnouncementBar />

      <Header
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />
    </>
  );

  const handleAddToCart = () => {
    if (!product) return;

    for (let index = 0; index < quantity; index++) {
      addToCart(product);
    }
  };

  // Loading state
  if (!product || !hasHydrated) {
    return (
  <>
    {pageHeader}

    <main className="container-shell min-h-[70vh] py-12">
        {!product && hasHydrated ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h1 className="text-2xl font-bold text-foreground">
              Product not found
            </h1>

            <p className="mt-2 text-sm text-muted">
              The product you&apos;re looking for doesn&apos;t exist.
            </p>

            <Link
              href="/"
              className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-hover"
            >
              Return to Marketplace
            </Link>
          </div>
        ) : (
          <div className="animate-pulse">
            <div className="h-5 w-40 rounded bg-surface-secondary" />

            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div className="aspect-square rounded-2xl bg-surface-secondary" />

              <div className="space-y-5">
                <div className="h-6 w-32 rounded bg-surface-secondary" />
                <div className="h-10 w-3/4 rounded bg-surface-secondary" />
                <div className="h-20 rounded bg-surface-secondary" />
                <div className="h-12 rounded bg-surface-secondary" />
              </div>
            </div>
          </div>
        )}
      </main>
      </>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  return (
  <>
    {pageHeader}

    <main className="container-shell min-h-screen pb-16 pt-8 sm:pt-12">

      {/* Breadcrumb navigation */}
      <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/" className="transition hover:text-primary">
          Home
        </Link>

        <span>/</span>

        <span>{product.category}</span>

        <span>/</span>

        <span className="font-semibold text-foreground">
          {product.name}
        </span>
      </div>

      {/* Product details */}
      <section className="grid gap-10 lg:grid-cols-2 lg:gap-14">

        {/* Product gallery */}
        <div>
          <ProductGallery
            images={galleryImages}
            productName={product.name}
          />
        </div>

        {/* Product information */}
        <div className="flex flex-col">

          <div className="flex items-center justify-between">
            <span className="rounded-md bg-primary-light px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-primary">
              {product.badge}
            </span>

            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              {product.category}
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1">
              <Star
                size={17}
                fill="#F59E0B"
                color="#F59E0B"
              />

              <span className="text-sm font-bold text-foreground">
                {product.rating}
              </span>
            </div>

            <span className="text-sm text-muted">
              ({product.reviews} customer reviews)
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-extrabold text-primary">
              {formatPrice(product.price)}
            </span>

            <span className="text-base text-muted line-through">
              {formatPrice(product.oldPrice)}
            </span>

            <span className="rounded-md bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">
              {Math.round(
                ((product.oldPrice - product.price) /
                  product.oldPrice) *
                  100
              )}% OFF
            </span>
          </div>

          {/* Description */}
          <div className="mt-7 border-t border-border pt-6">
            <h2 className="text-sm font-bold text-foreground">
              Product Description
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              {product.description ||
                "Discover this product and enjoy its carefully selected design and everyday functionality."}
            </p>
          </div>

          {/* Highlights */}
          {product.highlights &&
            product.highlights.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-bold text-foreground">
                  Product Highlights
                </h2>

                <ul className="mt-3 space-y-3">
                  {product.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-primary"
                      />

                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Quantity selector */}
          <div className="mt-8 border-t border-border pt-6">
            <span className="text-sm font-bold text-foreground">
              Quantity
            </span>

            <div className="mt-3 flex items-center gap-4">
              <div className="flex h-11 items-center overflow-hidden rounded-lg border border-border">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) =>
                      Math.max(1, current - 1)
                    )
                  }
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center text-muted transition hover:bg-surface-secondary disabled:opacity-40"
                >
                  <Minus size={16} />
                </button>

                <span className="w-10 text-center text-sm font-bold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center text-muted transition hover:bg-surface-secondary"
                >
                  <Plus size={16} />
                </button>
              </div>

              <span className="text-xs text-muted">
                {cartCount} items currently in your cart
              </span>
            </div>
          </div>

          {/* Purchase actions */}
          <div className="mt-6 grid grid-cols-[1fr_auto] gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-hover"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={
                isWishlisted
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={isWishlisted}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                isWishlisted
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-border text-muted hover:border-red-200 hover:text-red-500"
              }`}
            >
              <Heart
                size={21}
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>
          </div>

          {/* Customer reassurance */}
          <div className="mt-7 grid gap-4 rounded-xl bg-surface-secondary p-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <Truck size={20} className="shrink-0 text-primary" />

              <div>
                <p className="text-xs font-bold text-foreground">
                  Convenient Shopping
                </p>

                <p className="mt-1 text-[11px] text-muted">
                  Easy product selection
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck size={20} className="shrink-0 text-primary" />

              <div>
                <p className="text-xs font-bold text-foreground">
                  Secure Experience
                </p>

                <p className="mt-1 text-[11px] text-muted">
                  Frontend marketplace demo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product specifications */}
      {product.specifications &&
        product.specifications.length > 0 && (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-xl font-extrabold text-foreground">
              Product Specifications
            </h2>

            <p className="mt-2 text-sm text-muted">
              More information about this product.
            </p>

            <div className="mt-6 max-w-3xl overflow-hidden rounded-xl border border-border">
              {product.specifications.map((specification, index) => (
                <div
                  key={specification.label}
                  className={`grid grid-cols-2 gap-4 px-5 py-4 text-sm ${
                    index % 2 === 0
                      ? "bg-surface-secondary"
                      : "bg-surface"
                  }`}
                >
                  <span className="font-semibold text-foreground">
                    {specification.label}
                  </span>

                  <span className="text-muted">
                    {specification.value}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-border pt-10">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-foreground">
                You May Also Like
              </h2>

              <p className="mt-2 text-sm text-muted">
                Discover more products from {product.category}.
              </p>
            </div>

            <Link
              href="/#products"
              className="text-xs font-bold text-primary transition hover:text-primary-hover"
            >
              View All
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.slice(0, 4).map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
                isWishlisted={wishlist.includes(relatedProduct.id)}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>
      )}
      </main>
    </>
  );
}
