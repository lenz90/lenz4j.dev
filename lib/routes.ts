import type { Locale } from "@/i18n/config";

export function getLocalePath(locale: Locale): string {
  return `/${locale}`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}
