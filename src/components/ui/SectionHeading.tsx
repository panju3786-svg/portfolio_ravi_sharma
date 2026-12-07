"use client";

import React from "react";
import { KolamDivider } from "./KolamDivider";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`relative mb-8 max-w-3xl sm:mb-12 ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-block rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
            light
              ? "border-accent/40 bg-background/10 text-gold-light"
              : "border-border bg-surface text-accent-strong"
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`font-serif text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-4xl ${
          light ? "text-background" : "text-primary"
        }`}
      >
        {title}
      </h2>

      <div className={isCenter ? "mx-auto" : "mr-auto"}>
        <KolamDivider light={light} />
      </div>

      {subtitle && (
        <p
          className={`text-sm leading-relaxed sm:text-base ${
            light ? "text-background/80" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
