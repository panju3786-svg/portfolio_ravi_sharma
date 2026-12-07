"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { GalleryItem } from "@/content/gallery";
import { Locale } from "@/i18n/types";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  locale: Locale;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
  locale,
}) => {
  const currentItem = currentIndex !== null ? items[currentIndex] : null;

  const handlePrev = useCallback(() => {
    if (currentIndex !== null) {
      const nextIdx = (currentIndex - 1 + items.length) % items.length;
      onNavigate(nextIdx);
    }
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex !== null) {
      const nextIdx = (currentIndex + 1) % items.length;
      onNavigate(nextIdx);
    }
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    const previousOverflow = document.body.style.overflow;

    if (currentIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, onClose, handlePrev, handleNext]);

  if (!currentItem || currentIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === "ta" ? "புகைப்படம் பெரிதாக்கப்பட்டது" : "Image lightbox"}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/90 p-4 backdrop-blur-md sm:p-6"
    >
      {/* Top Bar with Counter and Close Button */}
      <div className="z-10 flex w-full max-w-5xl items-center justify-between pt-2 text-background">
        <div className="text-xs font-semibold tracking-wider text-gold-light sm:text-sm">
          {currentIndex + 1} / {items.length}
        </div>
        <button
          onClick={onClose}
          type="button"
          autoFocus
          className="rounded-full bg-surface/10 p-2.5 text-background transition-colors hover:bg-surface/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
          aria-label={locale === "ta" ? "மூடு" : "Close lightbox"}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Center Stage with Prev / Next Buttons */}
      <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4 overflow-hidden">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          type="button"
          className="absolute left-2 sm:left-4 z-20 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-background border border-border transition-all hover:scale-110 focus:outline-hidden"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        {/* Current Image */}
        <div className="relative w-full h-[65vh] max-h-[700px] flex items-center justify-center">
          <Image
            src={currentItem.src}
            alt={currentItem.alt[locale]}
            fill
            sizes="90vw"
            className="object-contain rounded-lg"
            priority
          />
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          type="button"
          className="absolute right-2 sm:right-4 z-20 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-background border border-border transition-all hover:scale-110 focus:outline-hidden"
          aria-label="Next photograph"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </div>

      {/* Bottom Caption Bar */}
      <div className="w-full max-w-3xl text-center pb-2 z-10">
        <h4 className="font-serif text-lg sm:text-xl font-bold text-background">
          {currentItem.title[locale]}
        </h4>
        <p className="text-xs sm:text-sm text-gold-light mt-0.5 flex items-center justify-center gap-1">
          <MapPin className="w-3.5 h-3.5" />
          <span>{currentItem.location[locale]}</span>
        </p>
      </div>
    </div>
  );
};
