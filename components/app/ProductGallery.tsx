"use client";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PRODUCT_BY_SLUG_QUERY_RESULT } from "@/sanity.types";
import { relative } from "path";

type ProductImages = NonNullable<
  NonNullable<PRODUCT_BY_SLUG_QUERY_RESULT>["images"]
>;

interface ProductGalleryProps {
  images: ProductImages | null;
  productName: string | null;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
        <span className="text-zinc-400">No images available</span>
      </div>
    );
  }

  const selectedImage = images[selectedIndex];

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-red-100 dark:bg-zinc-800">
        {selectedImage?.asset?.url ? (
          <Image
            src={selectedImage.asset.url}
            fill
            alt={productName ?? "Product Image"}
            sizes="max(width: 1024px) 100vw, 50vw"
            priority //tối ưu LCP
            className="object-contain"
          ></Image>
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            No image
          </div>
        )}
      </div>

      {/* Thumbnail Grid */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-6">
          {images.map((images, index) => (
            <button
              key={images._key}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1}`} //screen reader hiểu
              aria-pressed={selectedIndex === index} //biết ảnh nào đang active
              className={cn(
                "relative aspect-square rounded-md overflow-hidden bg-zinc-100 transition-all dark:bg-zinc-800",
                selectedIndex === index
                  ? "ring-1 ring-zinc-900 dark:ring-zinc-100"
                  : "hover:opacity-75",
              )}
            >
              {images.asset?.url ? (
                <Image
                  src={images.asset.url}
                  fill
                  alt={`${productName} thumbnail ${index + 1}`}
                  sizes="100px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-zinc-400">
                  N/A
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
