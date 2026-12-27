"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import NavLink from "./NavLink";
import ProductNavMenu, { type ProductMenuBranch } from "./ProductNavMenu";

export default function Header({
  locale,
  dict,
  productMenu,
}: {
  locale: Locale;
  dict: Dictionary;
  productMenu: ProductMenuBranch[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-dark)]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:gap-6 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex-shrink-0 text-lg font-bold text-white sm:text-xl"
        >
          Furaje Brem
        </Link>

        <nav className="hidden flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1 md:flex">
          <NavLink href={`/${locale}`}>{dict.nav.home}</NavLink>
          <ProductNavMenu locale={locale} dict={dict} branches={productMenu} />
          <NavLink href={`/${locale}#despre-noi`}>{dict.nav.about}</NavLink>
          <NavLink href={`/${locale}#contact`}>{dict.nav.contact}</NavLink>
        </nav>

        <div className="ml-auto flex flex-shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href={`/${locale}/distributors`}
            className="rounded-full bg-[var(--color-secondary)] px-3 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[var(--color-secondary-hover)] sm:px-4 sm:text-sm"
          >
            {dict.nav.ctaOffer}
          </Link>
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={dict.nav.menuToggle}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-[var(--color-background)] transition-colors hover:text-[var(--color-secondary)] md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-white/10 px-4 pb-3 pt-2 md:hidden"
        >
          <NavLink href={`/${locale}`} className="block w-full pt-2">
            {dict.nav.home}
          </NavLink>
          <ProductNavMenu locale={locale} dict={dict} branches={productMenu} mobile />
          <NavLink href={`/${locale}#despre-noi`} className="block w-full pt-2">
            {dict.nav.about}
          </NavLink>
          <NavLink href={`/${locale}#contact`} className="block w-full pt-2">
            {dict.nav.contact}
          </NavLink>
        </nav>
      )}
    </header>
  );
}

