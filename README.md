# Furaje Brem

Website for Furaje Brem — animal feed, premixes, concentrates, soybean/sunflower
meal ("șrot") and feed calcium. Built with Next.js (App Router), Tailwind CSS.
Product data lives in JSON files (no database). Content is available in
Romanian (`/ro`) and Hungarian (`/hu`). There's a password-protected admin
panel at `/admin` for managing products (not linked from the public site).

## Requirements

- Node.js 20+
- npm

## Getting started (development)

```bash
npm install
cp .env.example .env.local
```

Then fill in `.env.local`:

- `ADMIN_USERNAME` — the admin login username.
- `ADMIN_PASSWORD_HASH` — a bcrypt hash of the admin password. Generate one with:
  ```bash
  node -e "console.log(require('bcryptjs').hashSync('your-password', 12))"
  ```
  **Important:** bcrypt hashes contain `$` characters, which Next.js's `.env`
  loader treats as variable references. Escape every `$` as `\$` in the file,
  e.g. `ADMIN_PASSWORD_HASH=\$2b\$12\$...`.
- `JWT_SECRET` — a long random secret used to sign admin session cookies:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
  ```

Then run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000` (redirects to `/ro`), and `http://localhost:3000/admin`
for the admin panel.

## Production

```bash
npm run build
npm run start
```

Deploy to a persistent Node.js server (VPS/Docker), not a serverless/static
host — the admin panel writes directly to `data/products.json` and to
`public/images/products/` on disk, which requires a writable, persistent
filesystem.

Set the same environment variables (`ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`,
`JWT_SECRET`) on the server, with a strong unique password and secret. Serve
the app over HTTPS so the session cookie's `Secure` flag is effective.

## Managing products

Products are edited only through the admin panel:

1. Go to `/admin`, log in.
2. Add/edit/delete products, including images (JPG/PNG/WEBP, 5MB max per file).
3. Toggle "Produs recomandat" to feature a product on the landing page.

Data is stored in [data/products.json](data/products.json); translated UI text
lives in [data/i18n/ro.json](data/i18n/ro.json) and
[data/i18n/hu.json](data/i18n/hu.json).

## Project structure

- `app/[locale]/` — public site (landing page, `/produse` product listing with filters).
- `app/admin/` — admin panel (dashboard, product create/edit forms).
- `app/api/admin/` — admin API routes (login, logout, products CRUD, image upload).
- `lib/products.ts` — JSON-file-backed product data access.
- `lib/auth.ts` / `lib/session.ts` — session token creation/verification.
- `proxy.ts` — locale routing + `/admin` and `/api/admin` auth guard.
- `data/` — product and translation JSON files.
- `public/images/products/` — product images (placeholders included; replace with real photos via the admin panel).

## Branding

Colors are defined as CSS variables in [app/globals.css](app/globals.css)
(`--color-primary`, `--color-secondary`, `--color-background`, `--color-surface`,
`--color-dark`, `--color-border`, `--color-text`, `--color-error`, etc.) following
the Agro Depot Gazdabolt palette. Reusable component styles (buttons, cards,
inputs) live in the same file under `@layer components` (`.btn-primary`,
`.btn-secondary`, `.btn-outline`, `.card`, `.input-field`, `.badge-soft`).
Update the variables there if the brand colors change. Fonts are Poppins
(primary) with Inter as fallback, loaded via `next/font/google` in both
`app/[locale]/layout.tsx` and `app/admin/layout.tsx`.
