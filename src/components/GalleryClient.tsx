"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Welding Machines" | "Angle Grinders" | "Air Compressors" | "Workshop";
  src: string;
  alt: string;
  caption: string;
  href?: string;
}

interface GalleryClientProps {
  items: GalleryItem[];
}

const FILTERS = [
  "All",
  "Welding Machines",
  "Angle Grinders",
  "Air Compressors",
  "Workshop",
] as const;

export function GalleryClient({ items }: GalleryClientProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? "bg-[#f26522] text-white"
                  : "border border-neutral-300 bg-white text-neutral-800 hover:border-[#f26522] hover:text-[#f26522]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative flex flex-col overflow-hidden border border-neutral-200 bg-white text-left transition-all hover:border-[#f26522] hover:shadow-lg cursor-pointer"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f8f9fa]">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/35">
                <span className="inline-flex items-center gap-1.5 bg-[#0b0c0e]/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#f26522]" />
                  View Image
                </span>
              </span>
            </div>
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#f26522]">
                {item.category}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold uppercase tracking-wide text-[#0b0c0e]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-neutral-600">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/10 text-white hover:border-[#f26522] hover:bg-[#f26522] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-[#f26522] hover:bg-[#f26522] transition-colors cursor-pointer sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-[#f26522] hover:bg-[#f26522] transition-colors cursor-pointer sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full overflow-hidden border border-white/15 bg-[#14171c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#0b0c0e]">
              <Image
                src={currentItem.src}
                alt={currentItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-5 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f26522]">
                  {currentItem.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-300">
                  {currentItem.caption}
                </p>
              </div>
              {currentItem.href && (
                <Link
                  href={currentItem.href}
                  className="inline-flex shrink-0 items-center justify-center bg-[#f26522] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
                >
                  View Product
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
