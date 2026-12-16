# ATELIER - demo fashion store

Next.js (App Router) · TypeScript · Tailwind v4 · SQLite · Prisma · Lucide. One project, no Docker, no extra services.

## Run it

```bash
npm install
npx prisma migrate dev --name init   # creates dev.db and seeds 19 products + 3 sample orders
npm run dev
```

Storefront: http://localhost:3000  ·  Admin: http://localhost:3000/admin
Demo admin login: `admin@atelier.demo` / `atelier2026`

To start over with fresh demo data: `npm run db:reset`

## Notes

- **Images** are Unsplash URLs set in `prisma/seed.ts` (the `img()` helper). If a photo ever fails to load, a neutral
  "ATELIER" tile is shown instead. Swap any URL there (then `npm run db:reset`) or edit images per product in the admin.
- **Auth**: scrypt-hashed password + HMAC-signed httpOnly cookie (`src/lib/auth.ts`). Every admin page and every admin
  server action re-checks the session. Set a long random `AUTH_SECRET` in `.env` before showing it anywhere public.
- **Orders** are re-priced and stock-checked on the server inside a transaction; stock is decremented on purchase and
  restored if an admin cancels the order.
- Free delivery over $150, otherwise $12 (`src/lib/format.ts`).

## Layout

```
prisma/            schema + seed
src/lib/           db, auth, queries, formatting
src/components/    Header, CartDrawer, ProductCard, ProductView, CheckoutForm, admin/*
src/app/(store)/   home, shop, product, checkout, order confirmation
src/app/admin/     login + (panel)/ dashboard, products, categories, orders
src/app/actions.ts storefront server actions (newsletter, place order)
```
