import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site-config";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { Button } from "../ui/Button";
import { HeroBackground } from "./HeroBackground";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  MapPin,
  Phone,
  MessageCircle,
  Flame,
  ShieldCheck,
} from "lucide-react";

interface HeroProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const Hero: React.FC<HeroProps> = ({ locale, dict }) => {
  const whatsappUrl = buildWhatsAppUrl(dict.hero.whatsappMessage);
  const trustIcons = [Flame, MapPin, MessageCircle];

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background to-surface-muted/45">
      <HeroBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
      />

      {/* Faint rotating mandala in background (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 hidden -translate-y-1/2 opacity-[0.06] md:block"
      >
        <svg
          width="520"
          height="520"
          viewBox="0 0 200 200"
          fill="none"
          className="animate-mandala text-primary"
        >
          <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
          <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="0.6" />
          <path
            d="M100 10 L106 42 L135 22 L120 52 L156 44 L132 70 L170 76 L138 92 L172 110 L138 116 L160 144 L126 134 L136 170 L108 148 L100 186 L92 148 L64 170 L74 134 L40 144 L62 116 L28 110 L62 92 L30 76 L68 70 L44 44 L80 52 L65 22 L94 42 Z"
            stroke="currentColor"
            strokeWidth="0.6"
          />
        </svg>
      </div>

      {/* Softly floating marigold/gold particles (desktop only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
        {[
          { left: "12%", delay: "0s", duration: "14s" },
          { left: "28%", delay: "3s", duration: "17s" },
          { left: "48%", delay: "6s", duration: "15s" },
          { left: "66%", delay: "2s", duration: "18s" },
          { left: "82%", delay: "5s", duration: "16s" },
          { left: "92%", delay: "8s", duration: "19s" },
        ].map((p, idx) => (
          <span
            key={idx}
            className="animate-petal absolute bottom-0 h-2 w-2 rounded-full bg-accent/35"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <div className="container-page relative z-10 section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <div className="max-w-2xl">
            <p
              className="animate-rise inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary sm:text-sm"
              style={{ animationDelay: "0ms" }}
            >
              <MapPin className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
              <span>{dict.hero.locationBadge}</span>
            </p>

            <h1
              className="animate-rise text-shimmer mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.45] tracking-tight text-primary"
              style={{ animationDelay: "100ms" }}
            >
              {dict.hero.heading}
            </h1>

            <p
              className="animate-rise mt-4 text-base leading-[1.8] text-muted sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              {dict.hero.description}
            </p>

            <div
              className="animate-rise mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "300ms" }}
            >
              <Button
                href={siteConfig.contact.phoneLink}
                variant="primary"
                size="lg"
                className="btn-lift btn-shine w-full sm:w-auto"
                icon={<Phone className="h-4 w-4 text-gold-light animate-icon-ring" />}
              >
                {dict.hero.callNowBtn}
              </Button>
              <Button
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="lg"
                className="btn-lift w-full sm:w-auto"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                {dict.hero.whatsappBtn}
              </Button>
            </div>

            <ul
              className="animate-rise mt-8 flex flex-wrap gap-2.5 pt-2"
              style={{ animationDelay: "400ms" }}
            >
              {dict.hero.trust.map((point, index) => {
                const Icon = trustIcons[index] ?? ShieldCheck;
                return (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-surface px-3.5 py-2 shadow-card"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface-muted text-primary">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-medium leading-snug text-text">
                      {point}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Visual column (below the text on mobile so CTAs stay above the fold) */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <div className="relative mx-auto max-w-[360px] sm:max-w-[400px]">
                {/* Thin double gold outline offset 12px behind the arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 translate-x-2 translate-y-2 rounded-t-[999px] rounded-b-[28px] border border-accent/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 translate-x-1 translate-y-1 rounded-t-[999px] rounded-b-[26px] border border-accent/25"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-accent/35 bg-surface-muted shadow-soft">
                  <Image
                    src="/images/ravi-sharma-hero.jpg"
                    alt={dict.hero.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="animate-ken-burns object-cover"
                  />
                </div>
              </div>

              <div className="mt-5 rounded-[32px] border border-accent/25 bg-gradient-to-b from-surface to-background px-6 py-4 text-center shadow-card">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                  {locale === "ta" ? siteConfig.title.ta : siteConfig.title.en}
                </p>
                <p className="mt-0.5 font-serif text-xl font-bold text-primary sm:text-2xl">
                  {locale === "ta" ? siteConfig.name.ta : siteConfig.name.en}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {locale === "ta" ? siteConfig.temple.ta : siteConfig.temple.en}
                  {" · "}
                  {locale === "ta" ? siteConfig.location.ta : siteConfig.location.en}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
