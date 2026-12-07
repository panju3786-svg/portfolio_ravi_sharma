"use client";

import React from "react";
import { servicesData } from "@/content/services";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { ServiceCard } from "./ServiceCard";

interface ServiceGridProps {
  locale: Locale;
  dict: TranslationDictionary;
  limit?: number;
  variant?: "full" | "compact";
}

export const ServiceGrid: React.FC<ServiceGridProps> = ({
  locale,
  dict,
  limit,
  variant = "full",
}) => {
  const displayedServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {displayedServices.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          locale={locale}
          dict={dict}
          variant={variant}
        />
      ))}
    </div>
  );
};
