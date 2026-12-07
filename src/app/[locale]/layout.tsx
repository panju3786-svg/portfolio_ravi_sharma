import React from "react";
import { notFound } from "next/navigation";
import { Locale } from "@/i18n/types";
import { getDictionary, isValidLocale } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/contact/FloatingWhatsApp";
import { MobileActionBar } from "@/components/contact/MobileActionBar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";

export async function generateStaticParams() {
  return [{ locale: "ta" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const rawLocale = resolvedParams.locale;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Header locale={locale} dict={dict} />
      <main id="main-content" className="flex-1 animate-page">
        {children}
      </main>
      <Footer locale={locale} dict={dict} />
      <BackToTop label={locale === "ta" ? "மேலே செல்ல" : "Back to top"} />
      <FloatingWhatsApp locale={locale} />
      <MobileActionBar locale={locale} dict={dict} />
      {/* Room so the mobile action bar and floating button never cover content */}
      <div
        aria-hidden="true"
        className="h-[calc(4.25rem+env(safe-area-inset-bottom))] md:hidden"
      />
    </div>
  );
}
