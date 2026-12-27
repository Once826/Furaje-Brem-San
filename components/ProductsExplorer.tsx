"use client";

import { useRouter } from "next/navigation";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  CATEGORIES,
  TARGET_ANIMALS,
  type Product,
} from "@/lib/product-constants";
import ProductCard from "./ProductCard";
import FilterDropdown from "./FilterDropdown";

type ChipAnimal = "all" | "porci-scroafe" | "pasari" | "vaci" | "iepuri";
const CHIP_ANIMALS: ChipAnimal[] = ["all", "porci-scroafe", "pasari", "vaci", "iepuri"];
type FilterState = { categories: string[]; animals: string[]; packageSizes: string[]; brands: string[] };

export default function ProductsExplorer({
  products,
  locale,
  dict,
  availablePackageSizes,
  availableBrands,
  selected,
  page,
  pageSize,
  total,
  totalPages,
  sort,
  isLoadedView,
}: {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
  availablePackageSizes: string[];
  availableBrands: string[];
  selected: FilterState;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  sort: string;
  isLoadedView: boolean;
}) {
  const router = useRouter();

  function buildUrl(
    filters: FilterState,
    nextPage: number,
    nextPageSize: number,
    nextSort: string,
    loaded = false,
  ) {
    const query = new URLSearchParams();
    query.set("page", String(nextPage));
    query.set("pageSize", String(nextPageSize));
    query.set("sort", nextSort);
    if (loaded) query.set("loaded", "1");
    filters.categories.forEach((value) => query.append("category", value));
    filters.animals.forEach((value) => query.append("animal", value));
    filters.packageSizes.forEach((value) => query.append("package", value));
    filters.brands.forEach((value) => query.append("brand", value));
    return `/${locale}/products?${query.toString()}`;
  }

  function navigate(
    filters: FilterState,
    nextPage = 1,
    nextPageSize = pageSize,
    nextSort = sort,
    loaded = false,
  ) {
    router.push(buildUrl(filters, nextPage, nextPageSize, nextSort, loaded), { scroll: false });
  }

  function update<K extends keyof FilterState>(key: K, values: FilterState[K]) {
    navigate({ ...selected, [key]: values });
  }

  function toggleChipAnimal(chip: ChipAnimal) {
    update("animals", chip === "all" ? [] : [chip]);
  }

  const start = total === 0 ? 0 : isLoadedView ? 1 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="card space-y-6 p-4">
        <FilterDropdown
          label={dict.products.filters.category}
          allLabel={dict.products.filters.all}
          options={CATEGORIES.map((c) => ({ value: c, label: dict.categories[c] }))}
          selected={selected.categories}
          onChange={(values) => update("categories", values)}
        />
        <FilterDropdown
          label={dict.products.filters.animal}
          allLabel={dict.products.filters.all}
          options={TARGET_ANIMALS.map((a) => ({ value: a, label: dict.animals[a] }))}
          selected={selected.animals}
          onChange={(values) => update("animals", values)}
        />
        <FilterDropdown
          label={dict.products.filters.packageSize}
          allLabel={dict.products.filters.all}
          options={availablePackageSizes.map((s) => ({ value: s, label: s }))}
          selected={selected.packageSizes}
          onChange={(values) => update("packageSizes", values)}
        />
        {availableBrands.length > 0 && (
          <FilterDropdown
            label={dict.products.filters.brand}
            allLabel={dict.products.filters.all}
            options={availableBrands.map((b) => ({ value: b, label: b }))}
            selected={selected.brands}
            onChange={(values) => update("brands", values)}
            multiple={false}
          />
        )}
        <button
          type="button"
          onClick={() => navigate({ categories: [], animals: [], packageSizes: [], brands: [] })}
          className="btn-outline w-full"
        >
          {dict.products.filters.reset}
        </button>
      </aside>

      <div>
        <div className="sticky top-0 z-10 -mx-1 mb-6 flex gap-2 overflow-x-auto bg-[var(--color-background)] px-1 py-2">
          {CHIP_ANIMALS.map((chip) => {
            const active = chip === "all" ? selected.animals.length === 0 : selected.animals.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                onClick={() => toggleChipAnimal(chip)}
                aria-pressed={active}
                className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {dict.products.chips[chip]}
              </button>
            );
          })}
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--color-text-muted)]">
          <p>{dict.products.pagination.showing} {start}–{end} {dict.products.pagination.of} {total}</p>
          <label className="flex items-center gap-2">
            <span>{dict.products.pagination.pageSize}</span>
            <select
              className="input-field w-auto py-1.5"
              value={pageSize}
              onChange={(event) => navigate(selected, 1, Number(event.target.value))}
            >
              {[12, 24, 48, 72].map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span>{dict.products.sort.label}</span>
            <select
              className="input-field w-auto py-1.5"
              value={sort}
              onChange={(event) => navigate(selected, 1, pageSize, event.target.value)}
            >
              <option value="name-asc">{dict.products.sort.nameAsc}</option>
              <option value="name-desc">{dict.products.sort.nameDesc}</option>
              <option value="newest">{dict.products.sort.newest}</option>
              <option value="oldest">{dict.products.sort.oldest}</option>
            </select>
          </label>
        </div>

        {products.length === 0 ? (
          <p className="text-[var(--color-text-muted)]">{dict.products.noResults}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => {
              const productPage = isLoadedView ? Math.floor(index / pageSize) + 1 : page;
              const returnHref = buildUrl(selected, productPage, pageSize, sort);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  dict={dict}
                  returnHref={returnHref}
                />
              );
            })}
          </div>
        )}

        {page < totalPages && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigate(selected, page + 1, pageSize, sort, true)}
              className="btn-outline px-6 py-3"
            >
              {dict.products.pagination.loadMore}
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label={dict.products.pagination.navigation} className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => navigate(selected, page - 1)}
              className="btn-outline px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {dict.products.pagination.previous}
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                aria-current={pageNumber === page ? "page" : undefined}
                onClick={() => navigate(selected, pageNumber)}
                className={`rounded-md border px-3 py-2 text-sm ${pageNumber === page ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-[var(--color-border)] hover:border-[var(--color-primary)]"}`}
              >
                {pageNumber}
              </button>
            ))}
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => navigate(selected, page + 1)}
              className="btn-outline px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {dict.products.pagination.next}
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
