# agency — Seven Business website + CMS

React + Vite + Tailwind v4 frontend, Express + Prisma + PostgreSQL backend. Frontend and backend are fully separate and independently installable.

## Structure
```
agency/
  frontend/   React app (public site in src/pages, admin CMS in src/admin)
  backend/    Express REST API, Prisma schema/migrations in backend/prisma, uploads in backend/uploads
  package.json  root scripts running both
```

## Requirements
Node.js 20.19+ (or 22+), PostgreSQL 15+.

## Setup
```bash
# 1. install (root first for `concurrently`, then both apps)
npm install
npm run install:all

# 2. env files
cp backend/.env.example backend/.env    # edit DATABASE_URL, JWT_SECRET
cp frontend/.env.example frontend/.env

# 3. database (available from Phase 4 onward)
npm run db:migrate
npm run db:seed

# 4. run both
npm run dev
```
Frontend: http://localhost:5173 · API health: http://localhost:4000/api/health · Admin: http://localhost:5173/admin (Phase 5)

Run separately: `npm --prefix frontend run dev` / `npm --prefix backend run dev`.

## Docker (rekomendasi untuk lingkungan terpadu)
```bash
docker compose up -d --build     # PostgreSQL + migration + seed + backend + frontend (Nginx)
```
- Website: http://localhost/ · Admin: http://localhost/admin · API: http://localhost/api/health
- Saat container backend start, `backend/docker-entrypoint.sh` menjalankan
  `npx prisma migrate deploy` → `node prisma/seed.js` (idempotent) → server.
- Perintah perawatan & troubleshooting lengkap: lihat [MIGRATION_SEED.md](MIGRATION_SEED.md).

## Environment variables
| App | Variable | Purpose |
|---|---|---|
| backend | `PORT` | API port (default 4000) |
| backend | `DATABASE_URL` | PostgreSQL connection string |
| backend | `JWT_SECRET` | Signing secret for admin auth (long random string) |
| backend | `CLIENT_ORIGIN` | Allowed CORS origin (default http://localhost:5173) |
| backend | `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Akun admin pertama yang dibuat oleh `npm run db:seed` |
| backend | `UPLOAD_DIR` | Image upload folder (default ./uploads) |
| frontend | `VITE_API_URL` | API base URL (default http://localhost:4000/api) |

## API (Phase 4)
- Publik: `GET /api/public/home`, `/api/public/services/:slug`, `/api/public/blog-posts[/:slug]`
- Auth: `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` (cookie httpOnly)
- Admin (wajib login): `/api/admin/{services,trust-indicators,target-clients,benefits,stats,case-studies,partners,blog-posts,social-links,nav-items}` (GET, POST, PATCH/:id, DELETE/:id, POST /reorder), `/api/admin/sections/:key`, `/api/admin/settings/:key`, `/api/admin/media`, `/api/admin/overview`
- Catatan: `backend/prisma/seedData.js` berisi konten awal (bahasa Indonesia) yang dipakai seed; hanya mengisi data yang masih kosong.

## Status
- Phase 1 analysis and Phase 2 foundation: done (layout shell, design tokens, common components, API skeleton, Prisma schema).
- Phase 3 (homepage), Phase 4 (API, auth, seed) dan Phase 5 (admin UI di /admin + homepage membaca API): selesai.
- Halaman publik yang sudah ada: /, /services/:slug, /blog, /blog/:slug. Belum ada: /about, /services, /case-studies, /contact.
- Phase 6 (penyempurnaan visual + responsif): putaran pertama selesai, menunggu verifikasi screenshot.
