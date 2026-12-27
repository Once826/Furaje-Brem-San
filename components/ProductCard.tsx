import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import QuoteModal from "./QuoteModal";

export default function ProductCard({
  product,
  locale,
  dict,
  returnHref,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  returnHref?: string;
}) {
  const name = product.name[locale];
  const description = product.description[locale];
  const categoryLabel = dict.categories[product.category];
  const firstAnimal = product.targetAnimals[0];

  return (
    <div className="card flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={returnHref
          ? `/${locale}/products/${product.slug}?${new URLSearchParams({ returnTo: returnHref }).toString()}`
          : `/${locale}/products/${product.slug}`}
        className="flex flex-1 flex-col"
      >
        <div className="relative h-[220px] bg-white p-4">
          <Image
            src={product.images[0] ?? "/images/products/placeholder-concentrat.svg"}
            alt={name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft w-fit rounded-full px-3 py-1 text-xs font-semibold">
              {categoryLabel}
            </span>
            {firstAnimal && (
              <span className="w-fit rounded-full bg-[var(--color-background)] px-3 py-1 text-xs font-semibold text-[var(--color-text-muted)]">
                {dict.animals[firstAnimal]}
              </span>
            )}
          </div>
          <h3 className="font-semibold text-[var(--color-text)]">{name}</h3>
          <p className="line-clamp-3 text-sm text-[var(--color-text-muted)]">
            {description}
          </p>
          <p className="mt-auto pt-2 text-xs font-semibold text-[var(--color-text-muted)]">
            {dict.products.packagingLabel}: {product.packageSizes.map((s) => s[locale]).join(" / ")}
          </p>
        </div>
      </Link>
      <div className="border-t border-[var(--color-border)] p-4">
        <QuoteModal productName={name} recipientEmail={dict.home.contactEmail} dict={dict} />
      </div>
    </div>
  );
}

