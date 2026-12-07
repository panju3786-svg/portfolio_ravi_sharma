"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site-config";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  Phone,
  Menu,
  X,
  MessageCircle,
  Home,
  Sparkles,
  User,
  Images,
  Mail,
  Flame,
} from "lucide-react";

interface HeaderProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const Header: React.FC<HeaderProps> = ({ locale, dict }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);

      if (y > 120 && y > lastY + 6) {
        setIsHidden(true);
      } else if (y < lastY - 4 || y <= 40) {
        setIsHidden(false);
      }
      lastY = y;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home, icon: Home },
    { href: `/${locale}/services`, label: dict.nav.servicesShort, icon: Sparkles },
    { href: `/${locale}/about`, label: dict.nav.aboutShort, icon: User },
    { href: `/${locale}/gallery`, label: dict.nav.galleryShort, icon: Images },
    { href: `/${locale}/contact`, label: dict.nav.contactShort, icon: Mail },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === href;
    return pathname.startsWith(href);
  };

  const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    dict.hero.whatsappMessage
  )}`;

  const priestName = locale === "ta" ? siteConfig.name.ta : siteConfig.name.en;
  const templeName =
    locale === "ta" ? siteConfig.temple.ta : siteConfig.temple.en;

  return (
    <>
      <header
        className={`sticky top-3 z-50 mx-3 max-w-[1200px] rounded-full border border-accent/30 bg-gradient-to-b from-surface/95 to-background/95 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-4 sm:mx-4 xl:mx-auto ${
          isScrolled
            ? "shadow-[0_12px_32px_rgba(110,42,51,0.14)]"
            : "shadow-[0_6px_20px_rgba(110,42,51,0.08)]"
        } ${
          isHidden && !mobileMenuOpen
            ? "-translate-y-28 opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        {/* Tiny gold diya ornament centered on the top border (desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-accent/40 bg-surface px-1.5 py-0.5 text-accent-strong shadow-sm lg:flex"
        >
          <Flame className="animate-flame h-3 w-3 text-accent-strong" />
        </span>

        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
        >
          {dict.a11y.skipToContent}
        </a>

        <div className="px-3 sm:px-5">
          <div
            className={`flex items-center justify-between gap-2 transition-[height] duration-300 ${
              isScrolled ? "h-14 lg:h-[60px]" : "h-14 lg:h-[72px]"
            }`}
          >
            {/* Left: Om logo + name + single-line temple subtitle */}
            <Link
              href={`/${locale}`}
              className="flex min-w-0 items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="animate-om-breathe grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/60 bg-primary text-gold-light shadow-sm sm:h-10 sm:w-10">
                <span aria-hidden="true" className="font-serif text-[17px] leading-none">
                  ॐ
                </span>
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate font-serif text-sm font-bold text-primary sm:text-base">
                  {priestName}
                </span>
                <span className="hidden truncate text-[11px] font-medium text-muted sm:block">
                  {templeName}
                </span>
              </span>
            </Link>

            {/* Center: 5 single-line nav links (desktop >=1024px) */}
            <nav
              aria-label="Main"
              className="hidden items-center gap-1 lg:flex"
            >
              {navLinks.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active
                        ? "bg-gradient-to-r from-primary to-primary-dark text-background shadow-sm"
                        : "text-text hover:text-primary"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-4 right-4 h-[2px] origin-center scale-x-0 rounded-full bg-accent transition-transform duration-200 group-hover:scale-x-100"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Language switch + Call button + Mobile hamburger */}
            <div className="flex shrink-0 items-center gap-2">
              <LanguageSwitcher
                currentLocale={locale}
                label={dict.a11y.languageSelect}
              />

              <a
                href={siteConfig.contact.phoneLink}
                aria-label={dict.nav.callNow}
                className="animate-soft-pulse hidden min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
              >
                <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>{dict.nav.callNow}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={
                  mobileMenuOpen ? dict.a11y.closeMenu : dict.a11y.openMenu
                }
                className="grid h-10 w-10 place-items-center rounded-full border border-accent/30 bg-surface text-primary transition-colors hover:border-accent lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Thin gold scroll-progress line along the bottom edge of the bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-6 right-6 h-[2px] overflow-hidden rounded-full"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-accent-strong via-accent to-gold-light transition-transform duration-100"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-primary-dark/45 backdrop-blur-sm transition-opacity"
          />

          <aside
            id="mobile-nav-drawer"
            aria-label="Main"
            className="animate-drawer absolute bottom-0 right-0 top-0 flex w-full max-w-sm flex-col justify-between bg-background p-6 shadow-soft"
          >
            <div>
              <div className="flex items-center justify-between border-b border-accent/25 pb-4">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-bold text-primary">
                    {priestName}
                  </p>
                  <p className="truncate text-xs text-muted">{templeName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={dict.a11y.closeMenu}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-surface text-primary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-4 divide-y divide-accent/20">
                {navLinks.map((item, idx) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      style={{ animationDelay: `${idx * 50}ms` }}
                      className={`animate-stagger-item flex min-h-[56px] items-center gap-3 px-3 text-xl font-semibold transition-colors ${
                        active
                          ? "text-primary"
                          : "text-text hover:text-primary"
                      }`}
                    >
                      <Icon
                        className="h-5 w-5 shrink-0 text-accent-strong"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 border-t border-accent/25 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.contact.phoneLink}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-background shadow-sm"
                >
                  <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span>{dict.nav.callNow}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="text-center text-xs text-muted">
                {locale === "ta"
                  ? siteConfig.location.ta
                  : siteConfig.location.en}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
