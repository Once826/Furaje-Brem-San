import type { Metadata } from "next";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
import DistributorForm from "@/components/DistributorForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);

  return {
    title: dict.distributor.title,
    description: dict.distributor.subtitle,
    alternates: buildAlternates("/distribuitor", locale),
  };
}

export default async function DistribuitorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);

  return (
    <div>
      <section className="bg-[var(--color-background)] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-3xl font-bold text-[var(--color-primary-dark)]">
            {dict.distributor.title}
          </h1>
          <p className="mt-3 text-[var(--color-text-muted)]">
            {dict.distributor.subtitle}
          </p>
        </div>
        <div className="mx-auto mt-8 max-w-3xl px-6">
          <DistributorForm locale={locale} dict={dict} />
        </div>
      </section>
    </div>
  );
}
