import type { Metadata } from "next";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getAllProducts, type Product } from "@/lib/products";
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
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);
  const query = await searchParams;
  const allProducts = await getAllProducts();
  const listParam = (value: string | string[] | undefined) =>
    value === undefined ? [] : Array.isArray(value) ? value : [value];
  const categories = listParam(query.category);
  const animals = listParam(query.animal);
  const packageSizes = listParam(query.package);
  const brands = listParam(query.brand);
  const sortParam = Array.isArray(query.sort) ? query.sort[0] : query.sort;
  const sort = ["name-asc", "name-desc", "newest", "oldest"].includes(sortParam ?? "")
    ? sortParam!
    : "name-asc";
  const filtered = allProducts.filter((product) => {
    if (categories.length && !categories.includes(product.category)) return false;
    if (animals.length && !product.targetAnimals.some((animal) => animals.includes(animal))) return false;
    if (packageSizes.length && !product.packageSizes.some((size) => packageSizes.includes(size[locale]))) return false;
    if (brands.length && (!product.brand?.[locale] || !brands.includes(product.brand[locale]))) return false;
    return true;
  });
  filtered.sort((a, b) => {
    if (sort === "name-desc") return b.name[locale].localeCompare(a.name[locale], locale);
    if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
    if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
    return a.name[locale].localeCompare(b.name[locale], locale);
  });
  const parsePositiveInt = (value: string | string[] | undefined, fallback: number) => {
    const parsed = Number(Array.isArray(value) ? value[0] : value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
  };
  const requestedPageSize = parsePositiveInt(query.pageSize, 12);
  const pageSize = [12, 24, 48, 72].includes(requestedPageSize) ? requestedPageSize : 12;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(parsePositiveInt(query.page, 1), totalPages);
  const isLoadedView = query.loaded === "1" && page > 1;
  const products: Product[] = isLoadedView
    ? filtered.slice(0, page * pageSize)
    : filtered.slice((page - 1) * pageSize, page * pageSize);
  const availablePackageSizes = Array.from(new Set(allProducts.flatMap((p) => p.packageSizes.map((s) => s[locale])))).sort();
  const availableBrands = Array.from(new Set(allProducts.flatMap((p) => p.brand?.[locale] ? [p.brand[locale]] : []))).sort();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold text-[var(--color-primary-dark)]">
        {dict.products.title}
      </h1>
      <p className="mt-2 text-[var(--color-text-muted)]">{dict.products.subtitle}</p>
      <ProductsExplorer
        products={products}
        locale={locale}
        dict={dict}
        availablePackageSizes={availablePackageSizes}
        availableBrands={availableBrands}
        selected={{ categories, animals, packageSizes, brands }}
        page={page}
        pageSize={pageSize}
        total={filtered.length}
        totalPages={totalPages}
        sort={sort}
        isLoadedView={isLoadedView}
      />
    </div>
  );
}
