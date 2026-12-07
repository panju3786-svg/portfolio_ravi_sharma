import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { servicesData } from "@/content/services";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { ShareButton } from "./ShareButton";
import { KolamDivider } from "../ui/KolamDivider";
import {
  Phone,
  MessageCircle,
  MapPin,
  Building2,
  ArrowUpRight,
} from "lucide-react";

interface FooterProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const Footer: React.FC<FooterProps> = ({ locale, dict }) => {
  const currentYear = 2026;

  const quickLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/gallery`, label: dict.nav.gallery },
    { href: `/${locale}/community`, label: dict.nav.community },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="relative mt-8 bg-primary-dark text-background">
      {/* Curved temple-inspired top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mt-8 overflow-hidden leading-none text-primary-dark"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="h-7 w-full fill-current sm:h-10"
        >
          <path d="M0,48 C360,0 1080,0 1440,48 L1440,48 L0,48 Z" />
        </svg>
      </div>
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Priest & temple */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/60 bg-primary text-lg text-gold-light">
                <span aria-hidden="true" className="font-serif leading-none">
                  ॐ
                </span>
              </span>
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold leading-tight">
                  {locale === "ta" ? siteConfig.name.ta : siteConfig.name.en}
                </p>
                <p className="text-xs font-medium text-gold-light">
                  {locale === "ta" ? siteConfig.title.ta : siteConfig.title.en}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/75">
              {dict.footer.about}
            </p>

            <p className="mt-4 inline-flex rounded-full border border-accent/30 bg-white/5 px-3 py-1 text-[11px] font-medium text-gold-light">
              {locale === "ta"
                ? siteConfig.community.rotaryClub.ta
                : siteConfig.community.rotaryClub.en}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label={dict.footer.quickLinks}>
            <h2 className="font-serif text-base font-bold text-gold-light">
              {dict.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm text-background/80 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h2 className="font-serif text-base font-bold text-gold-light">
              {dict.footer.services}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-background/75">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <Link
                    href={`/${locale}/services`}
                    className="transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    {service.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-serif text-base font-bold text-gold-light">
              {dict.footer.contactInfo}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-background/80">
              <li className="flex items-start gap-2.5">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  {locale === "ta"
                    ? siteConfig.temple.address.ta
                    : siteConfig.temple.address.en}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  {locale === "ta" ? siteConfig.location.ta : siteConfig.location.en}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneLink}
                  className="inline-flex min-h-9 items-center font-semibold transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                >
                  {siteConfig.contact.phoneFormatted}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp · {siteConfig.contact.phoneFormatted}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <ShareButton
                label={dict.footer.share}
                copiedLabel={dict.footer.shareCopied}
                ariaLabel={dict.footer.shareAria}
              />
            </div>
          </div>
        </div>

        <KolamDivider light className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-background/65 sm:flex-row sm:text-left">
          <p>
            © {currentYear}{" "}
            {locale === "ta" ? siteConfig.name.ta : siteConfig.name.en}
            {" · "}
            {locale === "ta" ? siteConfig.temple.ta : siteConfig.temple.en}
            {". "}
            {dict.footer.rightsReserved}.
          </p>
          <p className="text-[11px] text-gold-light/70">
            {dict.footer.noteOnPhotos}
          </p>
        </div>
      </div>
    </footer>
  );
};
