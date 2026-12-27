import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getProductById, getProductBySlug } from "@/lib/products";
import { buildAlternates, SITE_URL } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const product = await getProductBySlug(slug) ?? await getProductById(slug);

  if (!product) {
    return {};
  }

  const name = product.name[locale];
  const description = product.description[locale];
  const image = product.images[0];

  return {
    title: name,
    description,
    alternates: buildAlternates(`/products/${product.slug}`, locale),
    openGraph: image
      ? { title: name, description, images: [{ url: image }] }
      : { title: name, description },
  };
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const query = await searchParams;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);
  const product = await getProductBySlug(slug);

  if (!product) {
    const legacyProduct = await getProductById(slug);
    if (legacyProduct) redirect(`/${locale}/products/${legacyProduct.slug}`);
    notFound();
  }

  const name = product.name[locale];
  const description = product.description[locale];
  const requestedReturnTo = Array.isArray(query.returnTo) ? query.returnTo[0] : query.returnTo;
  const backHref = requestedReturnTo?.startsWith(`/${locale}/products?`)
    ? requestedReturnTo
    : `/${locale}/products`;
  const categoryLabel = dict.categories[product.category];
  const images =
    product.images.length > 0
      ? product.images
      : ["/images/products/placeholder-concentrat.svg"];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: images,
    brand: product.brand?.[locale]
      ? { "@type": "Brand", name: product.brand[locale] }
      : undefined,
    category: categoryLabel,
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link
        href={backHref}
        className="text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
      >
        ← {dict.productDetail.back}
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr]">
        <div className="space-y-2">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-[var(--color-border)]">
            <Image
              src={images[0]}
              alt={name}
              fill
              sizes="(min-width: 768px) 280px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(1).map((src) => (
                <div
                  key={src}
                  className="relative h-16 w-full overflow-hidden rounded border border-[var(--color-border)]"
                >
                  <Image
                    src={src}
                    alt={name}
                    fill
                    sizes="70px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft w-fit rounded-full px-3 py-1 text-xs font-semibold">
              {categoryLabel}
            </span>
            {product.brand?.[locale] && (
              <span className="w-fit rounded-full bg-[var(--color-background)] px-3 py-1 text-xs font-semibold text-[var(--color-text-muted)]">
                {product.brand[locale]}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-[var(--color-text)]">{name}</h1>

          <div className="mt-6">
            <h2 className="text-sm font-semibold text-[var(--color-text)]">
              {dict.productDetail.animals}
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.targetAnimals.map((animal) => (
                <span
                  key={animal}
                  className="rounded bg-[var(--color-background)] px-2 py-1 text-xs text-[var(--color-text-muted)]"
                >
                  {dict.animals[animal]}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-sm font-semibold text-[var(--color-text)]">
              {dict.productDetail.packageSize}
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.packageSizes.map((size) => (
                <span
                  key={size[locale]}
                  className="rounded bg-[var(--color-background)] px-2 py-1 text-xs text-[var(--color-text-muted)]"
                >
                  {size[locale]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-[var(--color-border)] pt-8">
        <h2 className="text-xl font-bold text-[var(--color-text)]">
          {dict.productDetail.description}
        </h2>
        <p className="mt-4 whitespace-pre-line leading-7 text-[var(--color-text)]">
          {description}
        </p>
      </div>
    </div>
  );
}
