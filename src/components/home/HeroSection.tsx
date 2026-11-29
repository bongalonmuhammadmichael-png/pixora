import {
  ArrowRight,
  Package,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="container-shell pt-7 sm:pt-9">
      <div className="relative min-h-[390px] overflow-hidden rounded-2xl bg-[#102F5D] sm:min-h-[430px]">

        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800)",
          }}
        />

        {/* Dark blue overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102F5D] via-[#153B70]/95 to-[#153B70]/30" />

        {/* Hero content */}
        <div className="relative z-10 flex min-h-[390px] max-w-2xl flex-col justify-center px-7 py-12 text-white sm:min-h-[430px] sm:px-14">

          {/* Label */}
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
            <Sparkles size={14} />
            Your everyday marketplace
          </span>

          {/* Heading */}
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Discover More.
            <br />
            <span className="text-blue-300">
              Shop Smarter.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-md text-sm leading-7 text-blue-100 sm:text-base">
            Everything you love, all in one place. Explore electronics,
            fashion, home essentials and more at PIXORA.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              style={{ color: "#153B70" }}
              className="inline-flex h-12 items-center gap-3 rounded-xl bg-white px-6 text-sm font-bold transition hover:bg-blue-50"
            >
              <span>Explore Products</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#categories"
              className="inline-flex h-12 items-center rounded-xl border border-white/40 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse Categories
            </a>
          </div>

          {/* Benefits */}
          <div className="mt-9 flex flex-wrap gap-6 text-xs text-blue-100">
            <span className="flex items-center gap-2">
              <Package size={16} />
              Wide product selection
            </span>

            <span className="flex items-center gap-2">
              <ShoppingBag size={16} />
              Easy shopping experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
