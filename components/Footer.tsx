import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { company, legal, anpc } = dict.footer;

  return (
    <footer className="bg-[var(--color-dark)] text-[var(--color-background)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-white">{company.name}</p>
          <ul className="mt-3 space-y-1 text-sm text-[var(--color-background)]/80">
            <li>{company.cui}</li>
            <li>{company.regCom}</li>
            <li>{company.address}</li>
            <li>{company.ansvsa}</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">{legal.title}</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link
                href={`/${locale}/termeni`}
                className="text-[var(--color-background)]/80 hover:text-[var(--color-secondary)]"
              >
                {legal.terms}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/confidentialitate`}
                className="text-[var(--color-background)]/80 hover:text-[var(--color-secondary)]"
              >
                {legal.privacy}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/cookie-uri`}
                className="text-[var(--color-background)]/80 hover:text-[var(--color-secondary)]"
              >
                {legal.cookies}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">{anpc.title}</p>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href="https://anpc.ro/ce-este-sal/"
              target="_blank"
              rel="noopener noreferrer"
              title={anpc.sal}
              className="flex h-[50px] w-[250px] items-center justify-center rounded border border-[var(--color-background)]/30 bg-[var(--color-background)]/10 px-2 text-center text-xs font-semibold text-[var(--color-background)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
            >
              {anpc.sal}
            </a>
            <a
              href="https://ec.europa.eu/consumers/odr"
              target="_blank"
              rel="noopener noreferrer"
              title={anpc.sol}
              className="flex h-[50px] w-[250px] items-center justify-center rounded border border-[var(--color-background)]/30 bg-[var(--color-background)]/10 px-2 text-center text-xs font-semibold text-[var(--color-background)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
            >
              {anpc.sol}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-background)]/10 py-6 text-center text-sm text-[var(--color-background)]/70">
        <p>
          Furaje Brem &copy; {new Date().getFullYear()} — {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
