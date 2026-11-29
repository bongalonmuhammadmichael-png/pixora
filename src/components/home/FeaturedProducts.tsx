"use client";

import { useMemo } from "react";
import { ArrowRight, Package } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/types/product";
import ProductCard from "@/components/products/ProductCard";

interface FeaturedProductsProps {
  search: string;
  activeCategory: string;
  setSearch: (value: string) => void;
  setActiveCategory: (category: string) => void;
  wishlist: number[];
  onToggleWishlist: (productId: number) => void;
  onAddToCart: (product: Product) => void;
}

const categories = [
  "All Products",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Watches",
];

export default function FeaturedProducts({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  wishlist,
  onToggleWishlist,
  onAddToCart,
}: FeaturedProductsProps) {
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Curated for you
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Featured Products
          </h2>

          <p className="mt-2 text-sm text-muted">
            Discover products selected for your everyday lifestyle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveCategory("All Products")}
          className="flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
        >
          View all products
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeCategory === category
                ? "bg-primary text-white shadow-md shadow-blue-900/10"
                : "border border-border bg-surface text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-muted">
          Showing{" "}
          <span className="font-bold text-foreground">
            {filteredProducts.length}
          </span>{" "}
          products
        </p>

        <span className="text-xs text-muted">
          Explore our collection
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-secondary">
            <Package size={25} className="text-muted" />
          </div>

          <h3 className="text-lg font-bold text-foreground">
            No products found
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted">
            We couldn&apos;t find any products matching your search. Try another
            keyword or explore a different category.
          </p>

          <button
            type="button"
            onClick={() => {
            setSearch("");
            setActiveCategory("All Products");
            }}
            className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover"
          >
            Clear category filter
          </button>
        </div>
      )}
    </section>
  );
}
