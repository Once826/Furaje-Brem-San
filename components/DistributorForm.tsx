"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function DistributorForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [county, setCounty] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [gdpr, setGdpr] = useState(false);
  const t = dict.distributor;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!gdpr) return;
    const subject = `${t.title} - ${company || name}`;
    const body = [
      `${t.fields.name}: ${name}`,
      `${t.fields.company}: ${company}`,
      `${t.fields.county}: ${county}`,
      `${t.fields.phone}: ${phone}`,
      `${t.fields.email}: ${email}`,
      `${t.fields.message}: ${message}`,
    ].join("\n");
    window.location.href = `mailto:${dict.home.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <div>
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.name}
        </label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.company}
        </label>
        <input
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.county}
        </label>
        <input
          required
          value={county}
          onChange={(e) => setCounty(e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.phone}
        </label>
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="input-field"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.email}
        </label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-field"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
          {t.fields.message}
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="flex items-start gap-2 sm:col-span-2">
        <input
          id="gdpr-consent"
          type="checkbox"
          required
          checked={gdpr}
          onChange={(e) => setGdpr(e.target.checked)}
          className="mt-1"
        />
        <label htmlFor="gdpr-consent" className="text-sm text-[var(--color-text-muted)]">
          {t.gdprLabel}{" "}
          <Link
            href={`/${locale}/confidentialitate`}
            className="font-semibold text-[var(--color-primary)] hover:underline"
          >
            {t.gdprLinkLabel}
          </Link>
          .
        </label>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary">
          {t.submit}
        </button>
        <p className="mt-2 text-xs text-[var(--color-text-muted)]">{t.submitNote}</p>
      </div>
    </form>
  );
}
