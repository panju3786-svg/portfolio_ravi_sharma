"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface MobileActionBarProps {
  locale: Locale;
  dict: TranslationDictionary;
}

/**
 * Mobile-only sticky actions: the two things visitors actually need.
 * Hidden on desktop, where the floating WhatsApp button lives instead.
 */
export const MobileActionBar: React.FC<MobileActionBarProps> = ({ locale, dict }) => {
  const whatsappUrl = buildWhatsAppUrl(dict.hero.whatsappMessage);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a
          href={siteConfig.contact.phoneLink}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-sm font-semibold text-background transition-colors duration-200 hover:bg-primary-dark active:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
          {dict.hero.callNowBtn}
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-whatsapp-dark active:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {dict.hero.whatsappBtn}
        </a>
      </div>
    </div>
  );
};
