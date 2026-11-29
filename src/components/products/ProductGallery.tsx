"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  const selectedImage = images[activeImage] ?? images[0];

  if (!selectedImage) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-surface-secondary text-sm text-muted">
        Product image unavailable
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Main product image */}
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface-secondary">
        <Image
          key={selectedImage}
          src={selectedImage}
          alt={`${productName} - Image ${activeImage + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {/* Image thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-pressed={activeImage === index}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-surface-secondary transition ${
                activeImage === index
                  ? "border-primary ring-2 ring-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <Image
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
