import {
  Smartphone,
  Shirt,
  Sofa,
  Sparkles,
  Watch,
} from "lucide-react";

const categories = [
  { name: "Electronics", icon: Smartphone },
  { name: "Fashion", icon: Shirt },
  { name: "Home & Living", icon: Sofa },
  { name: "Beauty", icon: Sparkles },
  { name: "Watches", icon: Watch },
];

interface CategorySectionProps {
  setActiveCategory: (category: string) => void;
}

export default function CategorySection({
  setActiveCategory,
}: CategorySectionProps) {
  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);

    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="container-shell section-spacing">
      {/* Section heading */}
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-primary">
            Explore the marketplace
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Shop by Category
          </h2>

          <p className="mt-2 text-sm text-muted">
            Find exactly what you&apos;re looking for.
          </p>
        </div>

        <button
          onClick={() => handleCategoryClick("All Products")}
          className="hidden items-center gap-2 text-sm font-semibold text-primary hover:underline sm:flex"
        >
          View all →
        </button>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((category, index) => (
          <button
            key={category.name}
            onClick={() => handleCategoryClick(category.name)}
            className="group flex min-h-[145px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-110 ${
                index % 2 === 0
                  ? "bg-primary-light text-primary"
                  : "bg-surface-secondary text-secondary"
              }`}
            >
              <category.icon size={27} strokeWidth={1.8} />
            </div>

            <span className="text-sm font-semibold">
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
