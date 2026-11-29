
import {
  Package,
  ShoppingBag,
  Headphones,
} from "lucide-react";

const benefits = [
  {
    title: "Explore More",
    description: "Products for every lifestyle",
    icon: Package,
  },
  {
    title: "Shop with Ease",
    description: "A simple shopping experience",
    icon: ShoppingBag,
  },
  {
    title: "Discover Quality",
    description: "Explore carefully selected items",
    icon: Headphones,
  },
];

export default function BenefitsSection() {
  return (
    <section className="relative z-10 w-full border-y border-slate-200 bg-white">
      <div className="mx-auto grid min-h-[100px] w-full max-w-[1600px] grid-cols-1 divide-y divide-slate-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-center justify-center gap-3 px-4 py-6"
            >
              <Icon
                size={26}
                strokeWidth={2}
                className="shrink-0 text-blue-600"
              />

              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="text-xs text-slate-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
