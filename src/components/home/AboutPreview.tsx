"use client";

import React from "react";
import { siteConfig } from "@/content/site-config";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { SectionHeading } from "../ui/SectionHeading";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Button } from "../ui/Button";
import { ArrowRight, Flame, MapPin, Languages } from "lucide-react";

interface AboutPreviewProps {
  locale: Locale;
  dict: TranslationDictionary;
}

const FACT_ICONS = [Flame, MapPin, Languages];

export const AboutPreview: React.FC<AboutPreviewProps> = ({ locale, dict }) => {
  return (
    <section className="section-pad bg-background">
      <div className="container-page">
        <SectionHeading
          eyebrow={locale === "ta" ? "அறிமுகம்" : "Priest Profile"}
          title={dict.aboutPreview.heading}
          subtitle={dict.aboutPreview.subheading}
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] rounded-b-[28px] border border-accent/40"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-accent/30 bg-surface-muted shadow-card">
                <ImageWithFallback
                  src={siteConfig.images.portrait}
                  alt={dict.aboutPreview.photoAlt}
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="object-cover object-top"
                  badgeLabel={
                    locale === "ta" ? siteConfig.temple.ta : siteConfig.temple.en
                  }
                />
              </div>
            </div>
          </div>

          {/* Narrative + facts */}
          <div className="lg:col-span-7">
            <p className="text-base leading-[1.8] text-text sm:text-lg">
              {dict.aboutPreview.intro}
            </p>
            <p className="mt-3 text-sm leading-[1.8] text-muted sm:text-base">
              {dict.aboutPreview.details}
            </p>

            <dl className="mt-7 grid gap-3 sm:grid-cols-3">
              {dict.aboutPreview.facts.map((fact, index) => {
                const Icon = FACT_ICONS[index] ?? Flame;
                return (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-border bg-surface p-4 shadow-card"
                  >
                    <Icon
                      className="h-4 w-4 text-accent-strong"
                      aria-hidden="true"
                    />
                    <dt className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 font-serif text-base font-bold leading-snug text-primary">
                      {fact.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-7">
              <Button
                href={`/${locale}/about`}
                variant="primary"
                size="md"
                icon={<ArrowRight className="h-4 w-4 text-gold-light" />}
              >
                {dict.aboutPreview.learnMoreBtn}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
