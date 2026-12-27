"use client";

import { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Category, TargetAnimal } from "@/lib/product-constants";

export type ProductMenuBranch = {
  animal: TargetAnimal;
  categories: Category[];
};

const UNIVERSAL_CATEGORIES: Category[] = ["calciu-furajer", "srot"];

function productsHref(locale: Locale, animal?: TargetAnimal, category?: Category) {
  const query = new URLSearchParams();
  if (animal) query.set("animal", animal);
  if (category) query.set("category", category);
  const suffix = query.toString();
  return `/${locale}/products${suffix ? `?${suffix}` : ""}`;
}

function CategoryLinks({
  locale,
  dict,
  animal,
  categories,
  onNavigate,
}: {
  locale: Locale;
  dict: Dictionary;
  animal: TargetAnimal;
  categories: Category[];
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1">
      {categories.map((category) => (
        <Link
          key={category}
          href={productsHref(locale, animal, category)}
          onClick={onNavigate}
          className="block rounded-md px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary-dark)]"
        >
          {dict.categories[category]}
        </Link>
      ))}
    </div>
  );
}

export default function ProductNavMenu({
  locale,
  dict,
  branches,
  mobile = false,
}: {
  locale: Locale;
  dict: Dictionary;
  branches: ProductMenuBranch[];
  mobile?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeAnimal, setActiveAnimal] = useState<TargetAnimal>(branches[0]?.animal ?? "pasari");
  const activeBranch = branches.find((branch) => branch.animal === activeAnimal) ?? branches[0];

  if (mobile) {
    return (
      <details className="border-t border-white/10 py-2">
        <summary className="cursor-pointer list-none pt-1 text-sm font-medium text-[var(--color-background)]">
          <span className="flex items-center justify-between">
            {dict.nav.products}<span aria-hidden className="text-xs">▾</span>
          </span>
        </summary>
        <div className="mt-2 max-h-[60vh] space-y-4 overflow-y-auto rounded-lg bg-white p-3 text-[var(--color-text)]">
          {branches.map((branch) => (
            <section key={branch.animal}>
              <Link
                href={productsHref(locale, branch.animal)}
                className="block rounded-md px-2 py-2 font-semibold text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-soft)]"
              >
                {dict.animals[branch.animal]}
              </Link>
              <div className="ml-3 border-l border-[var(--color-border)] pl-2">
                <CategoryLinks locale={locale} dict={dict} animal={branch.animal} categories={branch.categories} />
              </div>
            </section>
          ))}
          <section className="border-t border-[var(--color-border)] pt-2">
            <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              {dict.nav.universal}
            </p>
            {UNIVERSAL_CATEGORIES.map((category) => (
              <Link
                key={category}
                href={productsHref(locale, undefined, category)}
                className="block rounded-md px-2 py-2 font-semibold text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-soft)]"
              >
                {dict.categories[category]}
              </Link>
            ))}
          </section>
        </div>
      </details>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="flex items-center gap-1">
        <NavLink href={`/${locale}/products`}>{dict.nav.products}</NavLink>
      </div>

      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[min(90vw,620px)] -translate-x-1/2 pt-3">
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-xl">
            <div className="grid grid-cols-[minmax(190px,0.9fr)_minmax(220px,1.1fr)]">
            <div className="border-r border-[var(--color-border)] p-3">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                {dict.nav.destinations}
              </p>
              {branches.map((branch) => (
                <Link
                  key={branch.animal}
                  href={productsHref(locale, branch.animal)}
                  onMouseEnter={() => setActiveAnimal(branch.animal)}
                  onFocus={() => setActiveAnimal(branch.animal)}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    activeAnimal === branch.animal
                      ? "bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)]"
                      : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
                  }`}
                >
                  {dict.animals[branch.animal]}<span aria-hidden className="text-xs">›</span>
                </Link>
              ))}
              <div className="mt-2 border-t border-[var(--color-border)] pt-2">
                {UNIVERSAL_CATEGORIES.map((category) => (
                  <Link
                    key={category}
                    href={productsHref(locale, undefined, category)}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-primary-dark)] transition-colors hover:bg-[var(--color-primary-soft)]"
                  >
                    {dict.categories[category]}
                  </Link>
                ))}
              </div>
            </div>
            <div className="p-4">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                {dict.nav.categories}
              </p>
              {activeBranch && (
                <>
                  <Link
                    href={productsHref(locale, activeBranch.animal)}
                    onClick={() => setOpen(false)}
                    className="mb-2 block rounded-md px-3 py-2 font-semibold text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-soft)]"
                  >
                    {dict.animals[activeBranch.animal]}
                  </Link>
                  <CategoryLinks
                    locale={locale}
                    dict={dict}
                    animal={activeBranch.animal}
                    categories={activeBranch.categories}
                    onNavigate={() => setOpen(false)}
                  />
                </>
              )}
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
