"use client";

import { useMemo, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  CATEGORIES,
  TARGET_ANIMALS,
  type Product,
} from "@/lib/product-constants";
import ProductCard from "./ProductCard";
import FilterDropdown from "./FilterDropdown";

type ChipAnimal = "all" | "porci-scroafe" | "pasari" | "vaci" | "iepuri";

const CHIP_ANIMALS: ChipAnimal[] = [
  "all",
  "porci-scroafe",
  "pasari",
  "vaci",
  "iepuri",
];

export default function ProductsExplorer({
  products,
  locale,
  dict,
}: {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [categories, setCategories] = useState<string[]>([]);
  const [animals, setAnimals] = useState<string[]>([]);
  const [packageSizes, setPackageSizes] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

  const availablePackageSizes = useMemo(() => {
    const sizes = new Set<string>();
    products.forEach((p) => p.packageSizes.forEach((s) => sizes.add(s[locale])));
    return Array.from(sizes).sort();
  }, [products, locale]);

  const availableBrands = useMemo(() => {
    const values = new Set<string>();
    products.forEach((p) => {
      if (p.brand?.[locale]) values.add(p.brand[locale]);
    });
    return Array.from(values).sort();
  }, [products, locale]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (categories.length > 0 && !categories.includes(p.category))
        return false;
      if (animals.length > 0 && !p.targetAnimals.some((a) => animals.includes(a)))
        return false;
      if (
        packageSizes.length > 0 &&
        !p.packageSizes.some((s) => packageSizes.includes(s[locale]))
      )
        return false;
      if (brands.length > 0 && (!p.brand?.[locale] || !brands.includes(p.brand[locale])))
        return false;
      return true;
    });
  }, [products, categories, animals, packageSizes, brands, locale]);

  function resetFilters() {
    setCategories([]);
    setAnimals([]);
    setPackageSizes([]);
    setBrands([]);
  }

  function toggleChipAnimal(chip: ChipAnimal) {
    if (chip === "all") {
      setAnimals([]);
      return;
    }
    setAnimals((prev) =>
      prev.includes(chip) ? prev.filter((a) => a !== chip) : [...prev, chip]
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="card space-y-6 p-4">
        <FilterDropdown
          label={dict.products.filters.category}
          allLabel={dict.products.filters.all}
          options={CATEGORIES.map((c) => ({ value: c, label: dict.categories[c] }))}
          selected={categories}
          onChange={setCategories}
        />

        <FilterDropdown
          label={dict.products.filters.animal}
          allLabel={dict.products.filters.all}
          options={TARGET_ANIMALS.map((a) => ({ value: a, label: dict.animals[a] }))}
          selected={animals}
          onChange={setAnimals}
        />

        <FilterDropdown
          label={dict.products.filters.packageSize}
          allLabel={dict.products.filters.all}
          options={availablePackageSizes.map((s) => ({ value: s, label: s }))}
          selected={packageSizes}
          onChange={setPackageSizes}
        />

        {availableBrands.length > 0 && (
          <FilterDropdown
            label={dict.products.filters.brand}
            allLabel={dict.products.filters.all}
            options={availableBrands.map((b) => ({ value: b, label: b }))}
            selected={brands}
            onChange={setBrands}
            multiple={false}
          />
        )}

        <button type="button" onClick={resetFilters} className="btn-outline w-full">
          {dict.products.filters.reset}
        </button>
      </aside>

      <div>
        <div className="sticky top-0 z-10 -mx-1 mb-6 flex gap-2 overflow-x-auto bg-[var(--color-background)] px-1 py-2">
          {CHIP_ANIMALS.map((chip) => {
            const isActive =
              chip === "all" ? animals.length === 0 : animals.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                onClick={() => toggleChipAnimal(chip)}
                aria-pressed={isActive}
                className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {dict.products.chips[chip]}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="text-[var(--color-text-muted)]">{dict.products.noResults}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

