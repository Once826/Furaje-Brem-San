import type { Metadata } from "next";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getAllProducts } from "@/lib/products";
import { buildAlternates } from "@/lib/seo";
import ProductsExplorer from "@/components/ProductsExplorer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);

  return {
    title: dict.products.title,
    description: dict.products.subtitle,
    alternates: buildAlternates("/products", locale),
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold text-[var(--color-primary-dark)]">
        {dict.products.title}
      </h1>
      <p className="mt-2 text-[var(--color-text-muted)]">{dict.products.subtitle}</p>
      <ProductsExplorer products={products} locale={locale} dict={dict} />
    </div>
  );
}
