import { DEFAULT_LOCALE, LOCALES, type Locale } from "./i18n";

export const SITE_URL = "https://www.furajebrem.ro";
export const SITE_NAME = "Furaje Brem";

/**
 * Builds `alternates` metadata (canonical + hreflang) for a given locale-less
 * path (e.g. "" for home, "/products", "/products/protamino-classico").
 */
export function buildAlternates(path: string, locale: Locale) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l] = `${SITE_URL}/${l}${path}`;
  }
  languages["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${path}`;

  return {
    canonical: `${SITE_URL}/${locale}${path}`,
    languages,
  };
}

export const OG_LOCALE: Record<Locale, string> = {
  ro: "ro_RO",
  hu: "hu_HU",
};
