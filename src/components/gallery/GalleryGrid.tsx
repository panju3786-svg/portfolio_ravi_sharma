"use client";

import React, { useState } from "react";
import { galleryCategories, galleryItems, GalleryCategory } from "@/content/gallery";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { GalleryLightbox } from "./GalleryLightbox";
import { Maximize2, MapPin } from "lucide-react";

interface GalleryGridProps {
  locale: Locale;
  dict: TranslationDictionary;
  limit?: number;
}

const ASPECT_CLASSES: Record<string, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  locale,
  dict,
  limit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter((item) => {
    if (selectedCategory === "all") return true;
    return item.category === selectedCategory;
  });

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <div>
      {/* Category filters */}
      {!limit && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {galleryCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                type="button"
                aria-pressed={isSelected}
                className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  isSelected
                    ? "border-primary bg-primary text-background shadow-sm"
                    : "border-border bg-surface text-muted hover:border-accent/70 hover:text-primary"
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>
      )}

      {/* Photo grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {displayedItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-accent/25 bg-surface text-left shadow-card transition-all duration-200 hover:border-accent/65 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label={`${item.title[locale]} — ${item.location[locale]}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
              <ImageWithFallback
                src={item.src}
                alt={item.alt[locale]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-light/60 bg-primary-dark/60 text-gold-light backdrop-blur-sm">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h4 className="font-serif text-base font-bold leading-snug text-primary">
                {item.title[locale]}
              </h4>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                <MapPin className="h-3 w-3 text-accent-strong" aria-hidden="true" />
                <span>{item.location[locale]}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      <GalleryLightbox
        items={displayedItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        locale={locale}
      />
    </div>
  );
};
