import type { Metadata } from "next";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);

  return {
    title: dict.legal.privacy.title,
    alternates: buildAlternates("/confidentialitate", locale),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);
  const t = dict.legal.privacy;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[var(--color-primary-dark)]">{t.title}</h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        {t.updated}: august 2026
      </p>
      <div className="mt-8 space-y-6">
        {t.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              {section.heading}
            </h2>
            <p className="mt-2 leading-7 text-[var(--color-text-muted)]">
              {section.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
