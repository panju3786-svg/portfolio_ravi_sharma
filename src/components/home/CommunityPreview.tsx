"use client";

import React from "react";
import { siteConfig } from "@/content/site-config";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { SectionHeading } from "../ui/SectionHeading";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Button } from "../ui/Button";
import { ArrowRight, Users } from "lucide-react";

interface CommunityPreviewProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const CommunityPreview: React.FC<CommunityPreviewProps> = ({
  locale,
  dict,
}) => {
  return (
    <section className="section-pad border-b border-border/70 bg-background">
      <div className="container-page">
        <SectionHeading
          eyebrow={locale === "ta" ? "சமூக அறப்பணி" : "Social Outreach"}
          title={dict.communitySection.heading}
          subtitle={dict.communitySection.subheading}
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Text */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary sm:text-sm">
              <Users className="h-4 w-4 text-accent-strong" aria-hidden="true" />
              {dict.communitySection.rotaryBadge}
            </p>

            <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-primary sm:text-3xl">
              {locale === "ta"
                ? "ஆன்மீக நெறியுடன் கூடிய மக்கள் நல்வாழ்வுப் பணி"
                : "Serving Society Hand in Hand with Spiritual Devotion"}
            </h3>

            <p className="mt-3 text-base leading-[1.8] text-muted sm:text-lg">
              {dict.communitySection.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-4 shadow-card">
                <h4 className="font-serif text-base font-bold text-primary">
                  {locale === "ta"
                    ? "சமூக நல்வாழ்வு உதவிகள்"
                    : "Community Welfare Initiatives"}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {locale === "ta"
                    ? "காரைக்குடி பகுதியில் தேவைப்படுவோருக்கான மனிதாபிமான உதவிகள் மற்றும் விழிப்புணர்வு நடவடிக்கைகள்."
                    : "Humanitarian assistance and support initiatives across Karaikudi and surrounding communities."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-4 shadow-card">
                <h4 className="font-serif text-base font-bold text-primary">
                  {locale === "ta"
                    ? "கல்வி & நல்வாழ்வு ஆதரவு"
                    : "Educational & Youth Support"}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {locale === "ta"
                    ? "மாணவர்களுக்கான கல்வி ஊக்கமளித்தல் மற்றும் சமுதாய அறப்பணிகளில் ஈடுபாடு."
                    : "Encouraging educational growth and participating in community service activities."}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Button
                href={`/${locale}/community`}
                variant="secondary"
                size="md"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {dict.communitySection.readMoreBtn}
              </Button>
            </div>
          </div>

          {/* Photo */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-card">
              <ImageWithFallback
                src={siteConfig.images.rotary}
                alt={
                  locale === "ta"
                    ? "ரோட்டரி கிளப் ஆஃப் காரைக்குடி சமூகப் பணி"
                    : "Rotary Club of Karaikudi community activity"
                }
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover"
                badgeLabel={
                  locale === "ta"
                    ? siteConfig.community.rotaryClub.ta
                    : siteConfig.community.rotaryClub.en
                }
                
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
