import React from "react";
import { Metadata } from "next";
import { Locale } from "@/i18n/types";
import { getDictionary, isValidLocale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { generatePageMetadata, generatePersonSchema } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CommunityPreview } from "@/components/home/CommunityPreview";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { ContactForm } from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Phone, MessageCircle, MapPin, Building2 } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "ta";
  return generatePageMetadata({ locale, path: "" });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const jsonLd = generatePersonSchema(locale);

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero — identity, trust, and call actions above the fold */}
      <Hero locale={locale} dict={dict} />

      {/* 2. About the priest */}
      <AboutPreview locale={locale} dict={dict} />

      {/* 3. Services */}
      <ServicesPreview locale={locale} dict={dict} />

      {/* 4. Community & Rotary involvement */}
      <CommunityPreview locale={locale} dict={dict} />

      {/* 5. Photo gallery */}
      <section className="section-pad border-b border-border/70 bg-background">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ta" ? "நிகழ்வுப் படங்கள்" : "Sacred Moments"}
            title={dict.gallerySection.heading}
            subtitle={dict.gallerySection.subheading}
          />

          <GalleryGrid locale={locale} dict={dict} limit={6} />

          <div className="mt-10 text-center">
            <Button
              href={`/${locale}/gallery`}
              variant="secondary"
              size="lg"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              {dict.gallerySection.viewAllBtn}
            </Button>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section-pad border-b border-border/70 bg-surface-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ta" ? "வழிகாட்டுதல்" : "Help & Guidance"}
            title={dict.faqSection.heading}
            subtitle={dict.faqSection.subheading}
          />

          <FAQAccordion locale={locale} dict={dict} />
        </div>
      </section>

      {/* 7. Direct contact & enquiry */}
      <section className="section-pad bg-background">
        <div className="container-page">
          <SectionHeading
            eyebrow={locale === "ta" ? "நேரடித் தொடர்பு" : "Get in Touch"}
            title={dict.contactSection.heading}
            subtitle={dict.contactSection.subheading}
          />

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Direct contact card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
                <h3 className="font-serif text-xl font-bold text-primary sm:text-2xl">
                  {locale === "ta" ? siteConfig.name.ta : siteConfig.name.en}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-strong">
                  {locale === "ta" ? siteConfig.title.ta : siteConfig.title.en}
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-muted text-primary">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {dict.contactSection.templeLabel}
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-text">
                        {locale === "ta"
                          ? siteConfig.temple.address.ta
                          : siteConfig.temple.address.en}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-muted text-primary">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {dict.contactSection.locationLabel}
                      </dt>
                      <dd className="mt-0.5 text-text">
                        {locale === "ta"
                          ? siteConfig.location.ta
                          : siteConfig.location.en}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-muted text-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {dict.contactSection.phoneLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={siteConfig.contact.phoneLink}
                          className="inline-flex min-h-9 items-center font-semibold text-primary hover:underline"
                        >
                          {siteConfig.contact.phoneFormatted}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-muted text-whatsapp">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {dict.contactSection.whatsappLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={buildWhatsAppUrl(dict.hero.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center font-semibold text-whatsapp-dark hover:underline"
                        >
                          {siteConfig.contact.phoneFormatted}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-2.5 border-t border-border pt-6">
                  <Button
                    href={siteConfig.contact.phoneLink}
                    variant="primary"
                    size="md"
                    className="w-full"
                    icon={<Phone className="h-4 w-4 text-gold-light" />}
                  >
                    {dict.hero.callNowBtn}
                  </Button>
                  <Button
                    href={buildWhatsAppUrl(dict.hero.whatsappMessage)}
                    external
                    variant="whatsapp"
                    size="md"
                    className="w-full"
                    icon={<MessageCircle className="h-4 w-4" />}
                  >
                    {dict.hero.whatsappBtn}
                  </Button>
                </div>
              </div>
            </div>

            {/* Enquiry form */}
            <div className="lg:col-span-7">
              <ContactForm locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
