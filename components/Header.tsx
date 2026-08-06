import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import NavLink from "./NavLink";

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <header className="sticky top-0 z-40 bg-[var(--color-dark)]">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex-shrink-0 text-xl font-bold text-white"
        >
          Furaje Brem
        </Link>

        <nav className="flex flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <NavLink href={`/${locale}`}>{dict.nav.home}</NavLink>
          <NavLink href={`/${locale}/produse`}>{dict.nav.products}</NavLink>
          <NavLink href={`/${locale}#despre-noi`}>{dict.nav.about}</NavLink>
          <NavLink href={`/${locale}/distribuitor`}>
            {dict.nav.distributor}
          </NavLink>
          <NavLink href={`/${locale}/distribuitor#contact`}>{dict.nav.contact}</NavLink>
        </nav>

        <div className="ml-auto flex min-w-0 flex-shrink-0 items-center gap-3">
          <Link
            href={`/${locale}/distribuitor`}
            className="hidden rounded-full bg-[var(--color-secondary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-secondary-hover)] sm:inline-block"
          >
            {dict.nav.ctaOffer}
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}

