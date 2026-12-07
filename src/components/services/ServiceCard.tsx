"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ServiceItem } from "@/content/services";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Button } from "../ui/Button";
import {
  MessageCircle,
  Phone,
  CheckCircle2,
  ArrowUpRight,
  Landmark,
  Home,
  Flame,
  Droplets,
  HeartHandshake,
  Users,
  Sparkles,
} from "lucide-react";

interface ServiceCardProps {
  service: ServiceItem;
  locale: Locale;
  dict: TranslationDictionary;
  variant?: "full" | "compact";
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  kumbabishekam: Landmark,
  grihapravesam: Home,
  homams: Flame,
  "special-poojas": Droplets,
  "marriage-rituals": HeartHandshake,
  "family-milestones": Users,
  "temple-festivals": Sparkles,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  locale,
  dict,
  variant = "full",
}) => {
  const whatsappUrl = buildServiceEnquiryUrl(service.title[locale], locale);
  const Icon = SERVICE_ICONS[service.id] ?? Sparkles;

  if (variant === "compact") {
    return (
      <article className="card-hover group relative mt-4 flex h-full flex-col rounded-[24px] border border-accent/25 bg-gradient-to-b from-surface to-background p-5 pt-9 shadow-card transition-all duration-200 hover:border-accent/65 hover:shadow-soft sm:rounded-[32px] sm:p-6 sm:pt-10">
        <span className="card-icon absolute -top-5 left-6 grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-surface text-primary shadow-card transition-transform duration-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-lg font-bold leading-snug text-primary">
          {service.title[locale]}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {service.shortDesc[locale]}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-10 items-center gap-1 pt-4 text-sm font-semibold text-accent-strong transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {dict.servicesSection.enquireShort}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-200 hover:border-accent/70 hover:shadow-soft">
      <div className="relative h-52 w-full overflow-hidden bg-surface-muted sm:h-60">
        <ImageWithFallback
          src={service.image}
          alt={service.title[locale]}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          badgeLabel={service.badge[locale]}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div>
          <h3 className="font-serif text-xl font-bold leading-snug text-primary">
            {service.title[locale]}
          </h3>
          <p className="mt-1 text-xs font-semibold text-accent-strong">
            {locale === "ta" ? service.title.en : service.title.ta}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {service.shortDesc[locale]}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-border/80 pt-3">
            {service.rituals[locale].slice(0, 3).map((ritual) => (
              <li key={ritual} className="flex items-start gap-2 text-xs text-text">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong"
                  aria-hidden="true"
                />
                <span>{ritual}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-2.5 border-t border-border/80 pt-4 sm:flex-row">
          <Button
            href={whatsappUrl}
            external
            variant="whatsapp"
            size="sm"
            className="flex-1 text-xs sm:text-sm"
            icon={<MessageCircle className="h-4 w-4" />}
          >
            {dict.servicesSection.enquireBtn}
          </Button>
          <Button
            href={`/${locale}/contact`}
            variant="secondary"
            size="sm"
            className="text-xs sm:text-sm"
            icon={<Phone className="h-3.5 w-3.5" />}
          >
            {dict.hero.callNowBtn}
          </Button>
        </div>
      </div>
    </article>
  );
};
