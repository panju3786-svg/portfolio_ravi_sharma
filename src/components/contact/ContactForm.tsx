"use client";

import React, { useState } from "react";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { servicesData } from "@/content/services";
import {
  ContactFormData,
  buildContactFormMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { MessageCircle, CheckCircle2, Copy } from "lucide-react";

interface ContactFormProps {
  locale: Locale;
  dict: TranslationDictionary;
}

const inputBase =
  "w-full rounded-xl border bg-background/60 px-4 py-3 text-base text-text placeholder:text-muted/70 transition-colors duration-200 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/25";

export const ContactForm: React.FC<ContactFormProps> = ({ locale, dict }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    preferredLang: locale === "ta" ? "தமிழ்" : "English",
    ceremonyType: "",
    details: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = dict.contactSection.validation.nameRequired;
    }
    if (!formData.phone.trim()) {
      errs.phone = dict.contactSection.validation.phoneRequired;
    } else if (formData.phone.replace(/[^0-9]/g, "").length < 8) {
      errs.phone = dict.contactSection.validation.phoneInvalid;
    }
    if (!formData.ceremonyType) {
      errs.ceremonyType = dict.contactSection.validation.ceremonyRequired;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const msg = buildContactFormMessage(formData, locale);
    setSubmittedMessage(msg);

    if (typeof window !== "undefined") {
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }
  };

  const copyToClipboard = () => {
    if (!submittedMessage) return;
    navigator.clipboard.writeText(submittedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const update = (patch: Partial<ContactFormData>) =>
    setFormData((current) => ({ ...current, ...patch }));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary"
      />

      <div className="mb-6">
        <h3 className="font-serif text-xl font-bold text-primary sm:text-2xl">
          {dict.contactSection.formTitle}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {dict.contactSection.formSubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label
              htmlFor="enquiry-name"
              className="mb-1.5 block text-sm font-semibold text-text"
            >
              {dict.contactSection.fields.name} <span aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder={dict.contactSection.fields.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "enquiry-name-error" : undefined}
              className={`${inputBase} ${
                errors.name ? "border-red-600" : "border-border"
              }`}
            />
            {errors.name && (
              <p id="enquiry-name-error" className="mt-1 text-xs text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="enquiry-phone"
              className="mb-1.5 block text-sm font-semibold text-text"
            >
              {dict.contactSection.fields.phone} <span aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={formData.phone}
              onChange={(e) => update({ phone: e.target.value })}
              placeholder={dict.contactSection.fields.phonePlaceholder}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
              className={`${inputBase} ${
                errors.phone ? "border-red-600" : "border-border"
              }`}
            />
            {errors.phone && (
              <p id="enquiry-phone-error" className="mt-1 text-xs text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Service */}
        <div>
          <label
            htmlFor="enquiry-service"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            {dict.contactSection.fields.ceremonyType}{" "}
            <span aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            value={formData.ceremonyType}
            onChange={(e) => update({ ceremonyType: e.target.value })}
            aria-invalid={Boolean(errors.ceremonyType)}
            aria-describedby={
              errors.ceremonyType ? "enquiry-service-error" : undefined
            }
            className={`${inputBase} ${
              errors.ceremonyType ? "border-red-600" : "border-border"
            }`}
          >
            <option value="">{dict.contactSection.fields.selectCeremony}</option>
            {servicesData.map((service) => (
              <option key={service.id} value={service.title[locale]}>
                {service.title[locale]}
              </option>
            ))}
            <option
              value={
                locale === "ta"
                  ? "பிற சிறப்புச் சடங்குகள்"
                  : "Other custom ceremony"
              }
            >
              {locale === "ta"
                ? "பிற சிறப்புச் சடங்குகள் / ஆலோசனை"
                : "Other special ceremony / consultation"}
            </option>
          </select>
          {errors.ceremonyType && (
            <p id="enquiry-service-error" className="mt-1 text-xs text-red-700">
              {errors.ceremonyType}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="enquiry-message"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            {dict.contactSection.fields.message}
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            value={formData.details}
            onChange={(e) => update({ details: e.target.value })}
            placeholder={dict.contactSection.fields.messagePlaceholder}
            className={`${inputBase} resize-y border-border`}
          />
        </div>

        <p className="rounded-xl border border-border bg-background/70 p-3 text-xs leading-relaxed text-muted">
          {dict.contactSection.notice}
        </p>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {dict.contactSection.fields.submitBtn}
        </button>
      </form>

      {submittedMessage && (
        <div className="mt-6 rounded-xl border border-border bg-background p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-xs font-bold text-primary">
              <CheckCircle2 className="h-4 w-4 text-whatsapp" aria-hidden="true" />
              <span>
                {locale === "ta"
                  ? "வாட்ஸ்அப் செய்தி நகல்:"
                  : "Prepared WhatsApp message:"}
              </span>
            </span>
            <button
              type="button"
              onClick={copyToClipboard}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold text-primary transition-colors hover:bg-surface-muted"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>
                {copied
                  ? locale === "ta"
                    ? "நகலெடுக்கப்பட்டது!"
                    : "Copied!"
                  : locale === "ta"
                    ? "நகலெடு"
                    : "Copy"}
              </span>
            </button>
          </div>
          <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-lg border border-border/70 bg-surface p-3 font-sans text-xs text-text">
            {submittedMessage}
          </pre>
        </div>
      )}
    </div>
  );
};
