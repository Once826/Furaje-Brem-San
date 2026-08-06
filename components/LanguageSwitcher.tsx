"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n";

const LOCALE_LABELS: Record<Locale, string> = {
  ro: "Română",
  hu: "Magyar",
};

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectLocale(next: Locale) {
    setOpen(false);
    if (next !== locale) {
      router.push(`/${next}${rest ? `/${rest}` : ""}`);
    }
  }

  return (
    <div ref={containerRef} className="relative flex-shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full border border-[var(--color-background)]/30 px-3 py-1 text-xs font-semibold uppercase text-[var(--color-background)] transition-colors hover:text-[var(--color-secondary)]"
      >
        {locale}
        <span aria-hidden className="text-[10px]">▾</span>
      </button>

      {open && (
        <div
          role="listbox"
          className="card absolute right-0 top-full z-20 mt-2 min-w-[8rem] overflow-hidden p-1"
        >
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              role="option"
              aria-selected={l === locale}
              onClick={() => selectLocale(l)}
              className={`block w-full rounded px-3 py-1.5 text-left text-sm normal-case ${
                l === locale
                  ? "bg-[var(--color-primary-soft)] font-semibold text-[var(--color-primary-dark)]"
                  : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
              }`}
            >
              {LOCALE_LABELS[l] ?? l.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
