import type { Product } from "@/types/product";

export const products: Product[] = [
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
    description:
      "Experience your favorite music with these premium wireless headphones. Designed with a modern aesthetic and comfortable fit, they are a great companion for everyday listening, work, and entertainment.",
    highlights: [
      "Modern over-ear headphone design",
      "Wireless listening experience",
      "Comfortable padded ear cushions",
      "Suitable for everyday use",
    ],
    specifications: [
      { label: "Category", value: "Wireless Headphones" },
      { label: "Design", value: "Over-ear" },
      { label: "Connectivity", value: "Wireless" },
      { label: "Usage", value: "Music, Work & Entertainment" },
      { label: "Style", value: "Premium Modern" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700",
    ],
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
    description:
      "Complete your everyday outfits with minimalist sneakers designed for a clean and contemporary look. Their versatile styling makes them easy to pair with casual outfits and everyday essentials.",
    highlights: [
      "Minimalist contemporary styling",
      "Versatile everyday footwear",
      "Casual outfit friendly",
      "Modern sneaker silhouette",
    ],
    specifications: [
      { label: "Category", value: "Fashion Footwear" },
      { label: "Style", value: "Minimalist Sneakers" },
      { label: "Design", value: "Contemporary" },
      { label: "Usage", value: "Casual & Everyday" },
      { label: "Fit", value: "Unspecified" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700",
    ],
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
    description:
      "Bring warmth and character to your living space with a modern ceramic table lamp. Its elegant appearance complements contemporary interiors, making it a stylish addition to bedrooms, desks, and living areas.",
    highlights: [
      "Modern ceramic-inspired design",
      "Elegant decorative appearance",
      "Suitable for bedrooms and living spaces",
      "Complements contemporary interiors",
    ],
    specifications: [
      { label: "Category", value: "Home & Living" },
      { label: "Product Type", value: "Table Lamp" },
      { label: "Style", value: "Modern" },
      { label: "Placement", value: "Indoor" },
      { label: "Material", value: "Ceramic-inspired design" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&sat=-20",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&fit=crop",
    ],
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
    description:
      "Refresh your daily beauty routine with this skincare essentials collection. Its thoughtfully presented selection makes it a convenient addition to your everyday personal care routine.",
    highlights: [
      "Everyday skincare collection",
      "Minimal and modern packaging",
      "Suitable for a daily beauty routine",
      "Convenient personal care essentials",
    ],
    specifications: [
      { label: "Category", value: "Beauty" },
      { label: "Product Type", value: "Skincare Collection" },
      { label: "Usage", value: "Daily Personal Care" },
      { label: "Presentation", value: "Modern Packaging" },
      { label: "Collection", value: "Skincare Essentials" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700",
    ],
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
    description:
      "Add a timeless finishing touch to your everyday style with this classic premium wristwatch. Its refined appearance makes it suitable for both casual outfits and more formal occasions.",
    highlights: [
      "Classic wristwatch styling",
      "Timeless and versatile appearance",
      "Suitable for everyday outfits",
      "Elegant accessory for different occasions",
    ],
    specifications: [
      { label: "Category", value: "Watches" },
      { label: "Product Type", value: "Wristwatch" },
      { label: "Style", value: "Classic" },
      { label: "Design", value: "Premium Everyday" },
      { label: "Usage", value: "Casual & Formal" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    ],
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
    description:
      "Enjoy a convenient everyday listening experience with modern wireless earbuds. Their compact design makes them easy to carry and suitable for music, entertainment, and daily activities.",
    highlights: [
      "Compact wireless earbud design",
      "Convenient everyday listening",
      "Portable charging case style",
      "Suitable for music and entertainment",
    ],
    specifications: [
      { label: "Category", value: "Electronics" },
      { label: "Product Type", value: "Wireless Earbuds" },
      { label: "Connectivity", value: "Wireless" },
      { label: "Design", value: "Compact" },
      { label: "Usage", value: "Everyday Listening" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=700",
      "https://images.unsplash.com/photo-1606400082777-ef05f3c5cde2?w=700",
    ],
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
    description:
      "Create a welcoming and stylish corner in your home with this contemporary lounge chair. Its modern furniture aesthetic makes it a great addition to living rooms, reading corners, and relaxing spaces.",
    highlights: [
      "Contemporary furniture design",
      "Stylish living room addition",
      "Suitable for reading corners",
      "Complements modern interiors",
    ],
    specifications: [
      { label: "Category", value: "Home & Living" },
      { label: "Product Type", value: "Lounge Chair" },
      { label: "Style", value: "Contemporary" },
      { label: "Placement", value: "Indoor" },
      { label: "Usage", value: "Living & Relaxation Spaces" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700",
      "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=700",
    ],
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
    description:
      "Complete your everyday look with a stylish handbag designed to complement a variety of outfits. Its elegant appearance makes it a versatile accessory for daily activities and casual occasions.",
    highlights: [
      "Elegant everyday handbag styling",
      "Versatile fashion accessory",
      "Complements different outfits",
      "Modern and refined appearance",
    ],
    specifications: [
      { label: "Category", value: "Fashion" },
      { label: "Product Type", value: "Handbag" },
      { label: "Style", value: "Luxury Everyday" },
      { label: "Design", value: "Contemporary" },
      { label: "Usage", value: "Daily & Casual Occasions" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&sat=-20",
    ],
  },
];
