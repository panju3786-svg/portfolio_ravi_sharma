"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { Locale } from "@/i18n/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  locale: Locale;
}

const HINT_KEY = "ravi-sharma-whatsapp-hint";

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ locale }) => {
  const [showHint, setShowHint] = useState(false);

  const label =
    locale === "ta"
      ? "வாட்ஸ்அப்பில் செய்தி அனுப்ப"
      : "Chat on WhatsApp";
  const hint =
    locale === "ta"
      ? "வணக்கம்! சடங்கு குறித்து வாட்ஸ்அப்பில் கேளுங்கள்."
      : "Vanakkam! Ask about a ceremony on WhatsApp.";
  const dismissLabel = locale === "ta" ? "மூடு" : "Dismiss";

  // Show the hint once per session after 4s, auto-hide after 6s.
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(HINT_KEY)) return;
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setShowHint(true);
    }, 4000);

    const hideTimer = window.setTimeout(() => {
      setShowHint(false);
      try {
        window.sessionStorage.setItem(HINT_KEY, "dismissed");
      } catch {
        /* storage can be unavailable in private mode */
      }
    }, 10000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const dismissHint = () => {
    setShowHint(false);
    try {
      window.localStorage.setItem(HINT_KEY, "dismissed");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden md:block">
      <div className="flex items-center gap-2">
        {showHint && (
          <div className="animate-rise pointer-events-auto flex max-w-[15rem] items-start gap-2 rounded-xl border border-border bg-surface px-3 py-2.5 text-xs font-medium leading-snug text-text shadow-soft">
            <span>{hint}</span>
            <button
              type="button"
              onClick={dismissHint}
              aria-label={dismissLabel}
              className="-mr-1 grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-surface-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <a
          href={buildWhatsAppUrl(label)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="pointer-events-auto grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-whatsapp text-white shadow-soft transition-colors duration-200 hover:bg-whatsapp-dark active:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
