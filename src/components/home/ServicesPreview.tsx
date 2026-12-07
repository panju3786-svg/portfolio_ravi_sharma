"use client";

import React from "react";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceGrid } from "../services/ServiceGrid";
import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";

interface ServicesPreviewProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const ServicesPreview: React.FC<ServicesPreviewProps> = ({ locale, dict }) => {
  return (
    <section className="section-pad border-y border-border/70 bg-surface-muted/40">
      <div className="container-page">
        <SectionHeading
          eyebrow={locale === "ta" ? "புனித சடங்குகள்" : "Sacred Rituals"}
          title={dict.servicesSection.heading}
          subtitle={dict.servicesSection.subheading}
        />

        <ServiceGrid locale={locale} dict={dict} limit={6} variant="compact" />

        <div className="mt-10 text-center">
          <Button
            href={`/${locale}/services`}
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            {dict.servicesSection.viewAllBtn}
          </Button>
        </div>
      </div>
    </section>
  );
};
