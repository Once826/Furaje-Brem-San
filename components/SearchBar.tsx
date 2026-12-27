"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type SearchResult = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 300;

export default function SearchBar({
  locale,
  placeholder,
  noResultsLabel,
}: {
  locale: Locale;
  placeholder: string;
  noResultsLabel: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      if (trimmed.length < MIN_QUERY_LENGTH) {
        setResults([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&locale=${locale}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setResults(data.results ?? []);
      } catch (err) {
        if (!(err instanceof DOMException && err.name === "AbortError")) {
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, locale]);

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

  const showDropdown =
    open && query.trim().length >= MIN_QUERY_LENGTH && !loading;

  return (
    <div ref={containerRef} className="relative w-full max-w-[220px] sm:max-w-[260px]">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        className="input-field rounded-full"
      />

      {showDropdown && (
        <div className="card absolute left-0 right-0 top-full z-20 mt-2 max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-[var(--color-text-muted)]">
              {noResultsLabel}
            </p>
          ) : (
            results.map((result) => (
              <Link
                key={result.slug}
                href={`/${locale}/products/${result.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-2 last:border-b-0 hover:bg-[var(--color-background)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={result.image}
                  alt={result.name}
                  className="h-10 w-10 flex-shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--color-text)]">
                    {result.name}
                  </p>
                  <p className="truncate text-xs text-[var(--color-text-muted)]">
                    {result.description}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
