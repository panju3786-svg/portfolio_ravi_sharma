import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale } from "@/i18n/types";
import { getDictionary, isValidLocale } from "@/i18n/routing";
import { generatePageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Camera, ShieldCheck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "ta";
  const dict = getDictionary(locale);
  return generatePageMetadata({
    locale,
    path: "/gallery",
    title: `${dict.gallerySection.heading} | ${locale === "ta" ? siteConfig.name.ta : siteConfig.name.en}`,
    description: dict.gallerySection.subheading,
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="section-pad bg-background">
      <div className="container-page">
        <SectionHeading
          eyebrow={locale === "ta" ? "நேரடிப் பதிவுகள்" : "Ceremonial Archive"}
          title={dict.gallerySection.heading}
          subtitle={dict.gallerySection.subheading}
        />

        {/* Authenticity Notice */}
        <div className="mb-10 max-w-3xl mx-auto p-4 rounded-xl bg-surface-muted/60 border border-border flex items-center gap-3 text-xs sm:text-sm text-muted">
          <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
          <p>{dict.gallerySection.photoNotice}</p>
        </div>

        {/* Interactive Filterable Gallery Grid */}
        <GalleryGrid locale={locale} dict={dict} />
      </div>
    </div>
  );
}
