"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Sparkles } from "lucide-react";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  badgeLabel?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  badgeLabel,
  className = "",
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="group relative h-full w-full overflow-hidden bg-surface-muted/50">
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-muted via-background to-accent/20"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-surface/80 text-accent-strong shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      ) : (
        <Image
          {...props}
          src={src}
          alt={alt}
          className={`transition-transform duration-500 group-hover:scale-105 ${className}`}
          onError={() => setHasError(true)}
        />
      )}

      {/* Optional Badge */}
      {badgeLabel && (
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-accent/30 bg-primary/90 px-3 py-1 text-xs font-semibold text-background shadow-sm backdrop-blur-sm">
          {badgeLabel}
        </span>
      )}
    </div>
  );
};
