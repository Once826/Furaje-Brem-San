"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Autentificare eșuată.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="card w-full max-w-sm p-8"
      >
        <h1 className="text-xl font-bold text-[var(--color-text)]">Admin — Furaje Brem</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">Autentificare necesară.</p>

        {error && (
          <p className="mt-4 rounded bg-[var(--color-error)]/10 px-3 py-2 text-sm text-[var(--color-error)]">
            {error}
          </p>
        )}

        <label className="mt-6 block text-sm font-medium text-[var(--color-text)]">
          Utilizator
          <input
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field mt-1"
          />
        </label>

        <label className="mt-4 block text-sm font-medium text-[var(--color-text)]">
          Parolă
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field mt-1"
          />
        </label>

        <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
          {loading ? "Se conectează..." : "Conectare"}
        </button>
      </form>
    </div>
  );
}
