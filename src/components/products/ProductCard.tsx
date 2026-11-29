"use client";

import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: number) => void;
  onAddToCart: (product: Product) => void;
}

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH")}`;

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50">

      {/* Product image */}
      <div className="relative aspect-square overflow-hidden bg-surface-secondary">

        <Link
          href={`/products/${product.id}`}
          aria-label={`View ${product.name} details`}
          className="absolute inset-0 z-0"
        >
          <div
            role="img"
            aria-label={product.name}
            className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `url("${product.image}")`,
            }}
          />
        </Link>

        {/* Product badge */}
        <span className="absolute left-3 top-3 z-10 rounded-md bg-white px-2.5 py-1.5 text-[9px] font-extrabold tracking-wide text-primary shadow-sm">
          {product.badge}
        </span>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition hover:scale-110 hover:text-red-500"
        >
          <Heart
            size={17}
            fill={isWishlisted ? "#ef4444" : "none"}
            color={isWishlisted ? "#ef4444" : "currentColor"}
          />
        </button>
      </div>

      {/* Product information */}
      <div className="p-3 sm:p-4">

        <Link
          href={`/products/${product.id}`}
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
            {product.category}
          </p>

          <h3 className="min-h-10 text-sm font-semibold leading-5 text-foreground transition group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <Star
            size={13}
            fill="#F59E0B"
            color="#F59E0B"
          />

          <span className="text-xs font-bold">
            {product.rating}
          </span>

          <span className="text-[10px] text-muted">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Pricing */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-base font-extrabold text-primary">
            {formatPrice(product.price)}
          </span>

          <span className="text-xs text-muted line-through">
            {formatPrice(product.oldPrice)}
          </span>
        </div>

        {/* Add to cart */}
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-xs font-bold text-white transition hover:bg-primary-hover"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
