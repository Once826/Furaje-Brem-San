"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "@/lib/i18n";

export default function QuoteModal({
  productName,
  recipientEmail,
  dict,
}: {
  productName: string;
  recipientEmail: string;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("");
  const t = dict.products.quote;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = `${t.modalTitle} - ${productName}`;
    const body = [
      `Produs: ${productName}`,
      `${t.fields.name}: ${name}`,
      `${t.fields.company}: ${company}`,
      `${t.fields.phone}: ${phone}`,
      `${t.fields.email}: ${email}`,
      `${t.fields.quantity}: ${quantity}`,
    ].join("\n");
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setOpen(false);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-outline w-full text-sm">
        {t.button}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setOpen(false)}
          >
          <div
            className="card w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[var(--color-primary-dark)]">
              {t.modalTitle}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">{productName}</p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                required
                placeholder={t.fields.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
              />
              <input
                placeholder={t.fields.company}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="input-field"
              />
              <input
                required
                placeholder={t.fields.phone}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field"
              />
              <input
                required
                type="email"
                placeholder={t.fields.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
              <input
                placeholder={t.fields.quantity}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="input-field"
              />
              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  {t.submit}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-outline flex-1"
                >
                  {t.close}
                </button>
              </div>
            </form>
          </div>
          </div>,
          document.body
        )}
    </>
  );
}
