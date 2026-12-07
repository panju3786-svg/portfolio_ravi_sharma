"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Flame } from "lucide-react";

interface SmartImageProps extends Omit<ImageProps, "onError" | "onLoad"> {
  badgeLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  badgeLabel,
  className = "",
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group relative h-full w-full overflow-hidden bg-surface-muted/60">
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-muted via-background to-accent/20"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-surface/80 text-accent-strong shadow-sm">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      ) : (
        <Image
          {...props}
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`transition-all duration-500 ease-out ${
            loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.02] opacity-0 blur-sm"
          } ${className}`}
        />
      )}

      {badgeLabel && (
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-accent/30 bg-primary/90 px-3 py-1 text-xs font-semibold text-background shadow-sm backdrop-blur-sm">
          {badgeLabel}
        </span>
      )}
    </div>
  );
};
