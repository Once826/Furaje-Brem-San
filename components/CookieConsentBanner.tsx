"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

const STORAGE_KEY = "cookie-consent";

type Consent = "all" | "necessary";

export default function CookieConsentBanner({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [visible, setVisible] = useState(false);
  const t = dict.cookieConsent;

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser-only API, must run after mount
      setVisible(true);
    }
  }, []);

  function setConsent(value: Consent) {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[0_-4px_14px_rgba(0,0,0,0.08)] sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-[var(--color-text)]">
          {t.message}{" "}
          <Link
            href={`/${locale}/cookie-uri`}
            className="font-semibold text-[var(--color-primary)] hover:underline"
          >
            {t.privacyLinkLabel}
          </Link>
        </p>
        <div className="flex flex-shrink-0 gap-3">
          <button
            type="button"
            onClick={() => setConsent("necessary")}
            className="btn-outline text-sm"
          >
            {t.rejectOptional}
          </button>
          <button
            type="button"
            onClick={() => setConsent("all")}
            className="btn-primary text-sm"
          >
            {t.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
