"use client";

import React, { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Locale } from "@/i18n/types";
import { getAlternatePath } from "@/i18n/routing";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  className?: string;
  size?: "sm" | "md";
  label?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLocale,
  className = "",
  size = "sm",
  label,
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const switchTo = (targetLocale: Locale) => {
    if (targetLocale === currentLocale) return;
    const targetPath = getAlternatePath(pathname, targetLocale);
    // scroll: false keeps the reader's position when the language changes.
    startTransition(() => {
      router.push(targetPath, { scroll: false });
    });
  };

  const sizeClasses =
    size === "sm"
      ? "min-h-9 px-2.5 text-xs"
      : "min-h-12 px-4 text-sm";

  const locales: { id: Locale; label: string }[] = [
    { id: "ta", label: "தமிழ்" },
    { id: "en", label: "English" },
  ];

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-surface p-0.5 ${className}`}
      role="group"
      aria-label={label ?? "Language"}
      data-pending={isPending ? "true" : undefined}
    >
      {locales.map((item) => {
        const active = item.id === currentLocale;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => switchTo(item.id)}
            aria-pressed={active}
            aria-label={item.label}
            className={`${sizeClasses} rounded-full font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active
                ? "bg-primary text-background shadow-xs"
                : "text-muted hover:text-primary hover:bg-surface-muted"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};
