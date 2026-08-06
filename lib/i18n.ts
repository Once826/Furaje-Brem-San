import ro from "@/data/i18n/ro.json";
import hu from "@/data/i18n/hu.json";

export const LOCALES = ["ro", "hu"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ro";

const dictionaries = { ro, hu };

export type Dictionary = typeof ro;

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: string): Dictionary {
  return isLocale(locale) ? dictionaries[locale] : dictionaries[DEFAULT_LOCALE];
}
