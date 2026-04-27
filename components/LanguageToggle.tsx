"use client";

import type { Locale } from "@/lib/i18n-messages";
import { useLanguage } from "@/components/LanguageProvider";

const pill =
  "rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors";

export function LanguageToggle() {
  const { locale, setLocale, messages } = useLanguage();
  const { langToggle } = messages;

  const set = (next: Locale) => () => setLocale(next);
  const toggle = () => setLocale(locale === "en" ? "sv" : "en");

  return (
    <>
      {/* Mobile: show the language you switch *to* (EN ↔ SV) */}
      <button
        type="button"
        onClick={toggle}
        className={`${pill} touch-manipulation sm:hidden bg-white/70 text-on-surface-variant shadow-sm ring-1 ring-outline-variant/50 backdrop-blur-md hover:text-on-surface dark:bg-slate-800/70 dark:ring-slate-600/50`}
        aria-label={
          locale === "en"
            ? langToggle.mobileSwitchToSv
            : langToggle.mobileSwitchToEn
        }
      >
        {locale === "en" ? langToggle.sv : langToggle.en}
      </button>

      {/* Desktop/tablet: segmented control */}
      <div
        className="hidden items-center rounded-full border border-outline-variant/50 bg-white/70 p-0.5 shadow-sm dark:border-slate-600/50 dark:bg-slate-800/70 sm:flex"
        role="group"
        aria-label={langToggle.groupAria}
      >
        <button
          type="button"
          onClick={set("en")}
          aria-pressed={locale === "en"}
          className={`${pill} touch-manipulation ${
            locale === "en"
              ? "bg-primary-container text-on-primary-container shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          {langToggle.en}
        </button>
        <button
          type="button"
          onClick={set("sv")}
          aria-pressed={locale === "sv"}
          className={`${pill} touch-manipulation ${
            locale === "sv"
              ? "bg-primary-container text-on-primary-container shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          {langToggle.sv}
        </button>
      </div>
    </>
  );
}
