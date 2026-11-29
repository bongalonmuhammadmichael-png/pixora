"use client";

import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import BenefitsSection from "@/components/home/BenefitsSection";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  UserRound,
  X,
  Zap,
  Headphones,
  Shirt,
  Sofa,
  Sparkles,
  Watch,
  Smartphone,
  Laptop,
  Package,
} from "lucide-react";

const categories = [
  { name: "All Products", icon: Package },
  { name: "Electronics", icon: Smartphone },
  { name: "Fashion", icon: Shirt },
  { name: "Home & Living", icon: Sofa },
  { name: "Beauty", icon: Sparkles },
  { name: "Watches", icon: Watch },
];

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.9,
    reviews: 128,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 2,
    name: "Minimalist Everyday Sneakers",
    category: "Fashion",
    price: 1899,
    oldPrice: 2599,
    rating: 4.8,
    reviews: 96,
    badge: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    id: 3,
    name: "Modern Ceramic Table Lamp",
    category: "Home & Living",
    price: 1599,
    oldPrice: 1999,
    rating: 4.7,
    reviews: 74,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
  },
  {
    id: 4,
    name: "Everyday Skincare Essentials",
    category: "Beauty",
    price: 1299,
    oldPrice: 1699,
    rating: 4.9,
    reviews: 215,
    badge: "TOP RATED",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
  },
  {
    id: 5,
    name: "Classic Premium Wristwatch",
    category: "Watches",
    price: 3299,
    oldPrice: 4299,
    rating: 4.8,
    reviews: 87,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 6,
    name: "Modern Wireless Earbuds",
    category: "Electronics",
    price: 1799,
    oldPrice: 2299,
    rating: 4.7,
    reviews: 143,
    badge: "HOT DEAL",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700",
  },
  {
    id: 7,
    name: "Contemporary Lounge Chair",
    category: "Home & Living",
    price: 5999,
    oldPrice: 7499,
    rating: 4.9,
    reviews: 52,
    badge: "FEATURED",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
  },
  {
    id: 8,
    name: "Luxury Everyday Handbag",
    category: "Fashion",
    price: 2199,
    oldPrice: 2899,
    rating: 4.8,
    reviews: 109,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
  },
];

const formatPrice = (price: number) =>
  `₱${price.toLocaleString("en-PH")}`;

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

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
      <CategorySection
        setActiveCategory={setActiveCategory}
      />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Featured products */}
      <section id="products" className="container-shell section-spacing">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-primary">
              Handpicked for you
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-2 text-sm text-muted">
              Discover popular picks from across the marketplace.
            </p>
          </div>

          <span className="rounded-full bg-primary-light px-4 py-2 text-xs font-bold text-primary">
            {filteredProducts.length} products
          </span>
        </div>

        {/* Category filters */}
        <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                activeCategory === category.name
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "border border-border bg-surface text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50"
              >
                <div className="relative aspect-square overflow-hidden bg-surface-secondary">
                  <div
                    role="img"
                    aria-label={product.name}
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url("${product.image}")` }}
                  />

                  <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1.5 text-[9px] font-extrabold tracking-wide text-primary shadow-sm">
                    {product.badge}
                  </span>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      wishlist.includes(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition hover:scale-110 hover:text-red-500"
                  >
                    <Heart
                      size={17}
                      fill={
                        wishlist.includes(product.id) ? "#ef4444" : "none"
                      }
                      color={
                        wishlist.includes(product.id) ? "#ef4444" : "currentColor"
                      }
                    />
                  </button>
                </div>

                <div className="p-3 sm:p-4">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {product.category}
                  </p>

                  <h3 className="min-h-10 text-sm font-semibold leading-5 text-foreground">
                    {product.name}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5">
                    <Star size={13} fill="#F59E0B" color="#F59E0B" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-[10px] text-muted">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-base font-extrabold text-primary">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-muted line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  <button
                    onClick={() => setCartCount((count) => count + 1)}
                    className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-xs font-bold text-white transition hover:bg-primary-hover"
                  >
                    <ShoppingCart size={15} />
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
            <Search size={32} className="mx-auto mb-3 text-muted" />
            <h3 className="font-bold">No products found</h3>
            <p className="mt-2 text-sm text-muted">
              Try another search or browse all products.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Products");
              }}
              className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Promotional banner */}
      <section id="deals" className="container-shell pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary-light p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-primary">
              More to discover
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Find something you'll love.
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
                <a href="#categories" className="hover:text-primary">Categories</a>
                <a href="#products" className="hover:text-primary">Featured Products</a>
                <a href="#deals" className="hover:text-primary">Discover More</a>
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
