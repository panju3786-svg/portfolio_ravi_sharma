"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

interface ShareButtonProps {
  label: string;
  copiedLabel: string;
  ariaLabel: string;
}

/**
 * Native share sheet where supported, clipboard fallback otherwise.
 * Used in the footer, so social sharing never crowds the header.
 */
export const ShareButton: React.FC<ShareButtonProps> = ({
  label,
  copiedLabel,
  ariaLabel,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    const title = document.title;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // The visitor dismissed the sheet — fall through to copying.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(label, url);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={ariaLabel}
      className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-gold-light/30 bg-white/5 px-3.5 text-xs font-semibold text-gold-light transition-colors duration-200 hover:border-gold-light/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};
