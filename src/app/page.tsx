"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import BenefitsSection from "@/components/home/BenefitsSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";

import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");

  // Cart Store
  const cartItems = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);

  // Wishlist Store
  const wishlist = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  // Calculate total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Wait until the component mounts before displaying persisted data
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Announcement bar */}
      <AnnouncementBar />

      {/* Main Header */}
      <Header
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Category Section */}
      <CategorySection setActiveCategory={setActiveCategory} />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Featured Products */}
      <FeaturedProducts
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
        onAddToCart={addToCart}
      />

      {/* Promotional banner */}
      <section id="deals" className="container-shell pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary-light p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-primary">
              More to discover
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Find something you&apos;ll love.
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              Explore our growing collection of products across your favorite
              categories.
            </p>
          </div>

          <a
            href="#categories"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover"
          >
            Explore Marketplace
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="container-shell py-10">
          <div className="flex flex-col justify-between gap-8 sm:flex-row">
            <div className="max-w-sm">
              <a href="#" className="inline-flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                  <ShoppingBag size={20} />
                </div>

                <span className="text-xl font-extrabold tracking-tight text-secondary">
                  PIXORA<span className="text-primary">.</span>
                </span>
              </a>

              <p className="mt-4 text-sm leading-6 text-muted">
                Discover more. Shop smarter. Your everyday marketplace for
                products that fit your lifestyle.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold">Explore PIXORA</h3>

              <div className="flex flex-col gap-3 text-sm text-muted">
                <a href="#categories" className="hover:text-primary">
                  Categories
                </a>

                <a href="#products" className="hover:text-primary">
                  Featured Products
                </a>

                <a href="#deals" className="hover:text-primary">
                  Discover More
                </a>
              </div>
            </div>
          </div>

          <div className="mt-9 border-t border-border pt-6 text-center text-xs text-muted sm:text-left">
            © {new Date().getFullYear()} PIXORA. All rights reserved.
            <span className="ml-2">Frontend marketplace demo.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
