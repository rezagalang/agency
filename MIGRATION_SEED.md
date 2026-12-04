# Panduan Migrasi, Seed, dan Inisialisasi Website (Docker)

Dokumen ini menjelaskan bagaimana database PostgreSQL, Prisma migration, seed konten CMS,
backend, dan frontend diinisialisasi otomatis melalui Docker Compose — serta perintah
perawatan untuk memeriksanya.

## 1. Penyebab masalah sebelumnya

| # | Masalah | Dampak |
|---|---|---|
| 1 | Seed **tidak pernah dijalankan** di container backend (CMD Dockerfile hanya `prisma migrate deploy && npm start`) | Database punya tabel tapi seluruh konten CMS kosong/null |
| 2 | `frontend/docker-entrypoint.sh` dan `frontend/nginx.conf` berakhir dengan line ending CRLF | Container frontend crash-loop (`exec ... no such file or directory`) |
| 3 | Blok aset statis di `nginx.conf` memakai `alias` pada `location` regex | Risiko aset `.js`/`.css` tidak terlayani sehingga React tidak mount (halaman kosong) |
| 4 | URL gambar lama `photo-1460925895917-adf4ee868e4d` sudah **404** di Unsplash | Gambar section Services & Blog rusak |
| 5 | Setting `branding` tidak pernah di-seed, konten seed masih bahasa Inggris/placeholder | `branding: null`, konten tidak sesuai kebutuhan |
| 6 | `GET /admin/stats` (dashboard) bentrok dengan modul CRUD `stats` | Dashboard admin menampilkan angka 0 |
| 7 | Parsing tanggal blog `new Date("January 11, 2026 UTC")` tidak stabil | Berisiko seed gagal pada runtime tertentu |

## 2. File yang diubah / ditambah

| File | Perubahan |
|---|---|
| `backend/docker-entrypoint.sh` | **Baru** — urutan wajib: `prisma migrate deploy` → `node prisma/seed.js` → `node src/server.js`, dengan pesan error jelas bila salah satu gagal |
| `backend/Dockerfile` | Menyalin entrypoint; `CMD ["sh", "./docker-entrypoint.sh"]` |
| `backend/prisma/seed.js` | Idempotent (count-guard + `upsert ... update: {}`), seed setting `branding`, tanggal blog di-parse aman, excerpt/body blog ikut di-seed, ringkasan log tanpa rahasia |
| `backend/prisma/seedData.js` | Konten awal seluruh section dalam **bahasa Indonesia profesional**, struktur sama dengan respons `/api/public/home`, semua URL gambar diverifikasi 200 |
| `backend/src/routes/admin.js` | Endpoint dashboard dipindah ke `GET /admin/overview` (tidak lagi bentrok dengan modul `stats`) |
| `backend/src/routes/public.js` | Format tanggal blog memakai locale `id-ID` |
| `backend/package.json` | Konfigurasi `prisma.seed` agar `npx prisma db seed` bisa dipakai |
| `frontend/nginx.conf` | `root` eksplisit, `location ^~ /api/` & `^~ /uploads/` menang atas lokasi regex, aset statis memakai `try_files $uri =404`, line ending LF |
| `frontend/docker-entrypoint.sh` | Line ending dinormalkan ke LF |
| `frontend/Dockerfile` | `sed -i 's/\r$//'` sebagai pengaman line ending entrypoint |
| `frontend/index.html` | Perbaikan karakter rusak (mojibake), judul/deskripsi sesuai SEO, `lang="id"` |
| `frontend/src/admin/pages/DashboardPage.jsx` | Memanggil `GET /admin/overview` |
| `docker-compose.fresh-test.yml` | **Baru** — konfigurasi pengujian database kosong (volume & port terpisah) |
| `verify-site.js` | **Baru** — verifikasi browser (Playwright): seluruh section tampil, tanpa error JS, gambar termuat, login admin |
| `README.md` | Menambahkan bagian Docker |

Tidak ada perubahan pada `docker-compose.yml`, Prisma schema, maupun migration yang sudah ada.
Persistent volume `postgres_data` dan `uploads_data` tetap dipertahankan.

## 3. Menjalankan Docker

```bash
docker compose up -d --build
```

Urutan startup (dijamin oleh `depends_on` + healthcheck):

1. `db` (PostgreSQL 17 Alpine) mulai → healthcheck `pg_isready` **healthy**
2. `backend` menunggu `db` healthy, lalu menjalankan:
   - `npx prisma migrate deploy`
   - `node prisma/seed.js` (idempotent)
   - `node src/server.js`
3. healthcheck backend `GET /api/health` **healthy**
4. `frontend` (Nginx) menyusul dan reverse-proxy `/api/` ke service `backend` lewat network `agency_network`

Website: <http://localhost/> — Admin: <http://localhost/admin>

## 4. Migration

```bash
# otomatis saat container backend start (lihat backend/docker-entrypoint.sh)
docker compose exec backend npx prisma migrate deploy

# cek status migration
docker compose exec backend npx prisma migrate status

# lokal (non-Docker)
npm run db:migrate          # = prisma migrate dev (hanya untuk development)
```

Catatan: production Docker selalu memakai `prisma migrate deploy` (bukan `migrate dev`,
bukan `db push`). Kegagalan migration menghentikan container dengan pesan error jelas.

## 5. Seed

```bash
# otomatis setelah migration saat container backend start
docker compose exec backend node prisma/seed.js

# atau via Prisma
docker compose exec backend npx prisma db seed

# lokal
npm run db:seed
```

Sifat seed:

- **Idempotent** — aman dijalankan berulang; daftar data hanya diisi bila tabel masih kosong
  (`count() > 0 → skip`), section/setting memakai `upsert` dengan `update: {}`
- **Tidak menimpa edit admin** — konten yang sudah diubah lewat dashboard tidak dikembalikan ke default
- **Admin tidak di-reset** — akun admin dibuat sekali dari `ADMIN_EMAIL`/`ADMIN_PASSWORD`
  (password di-hash bcrypt, cost 12); restart container tidak mengganti password
- **Tidak ada rahasia di log** — log hanya berisi ringkasan jumlah baris dan alamat email admin

## 6. Perawatan & pemeriksaan

```bash
docker compose ps                       # status seluruh container (harus healthy)
docker compose logs backend             # log migration + seed + server
docker compose logs -f backend          # log realtime
docker compose exec backend npx prisma migrate status

# memastikan seluruh konten CMS terisi (harus semua "ok", tidak ada null/array kosong)
curl -s http://localhost/api/public/home

# jumlah data per modul dari sisi admin
curl -s -c /tmp/c -X POST http://localhost/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"<ADMIN_PASSWORD>"}'
curl -s -b /tmp/c http://localhost/api/admin/overview

# verifikasi browser menyeluruh (section tampil, tanpa error JS, gambar termuat, login admin)
npm run verify:site
```

Expected isi `/api/public/home` setelah seed: `nav` 6 item, `hero/about/services/targetClients/
benefits/expertise/caseStudies/cta/partners/blog/footer/general/branding/seo` terisi,
`trust` 4 item, `partners` 8 item, `blog` 4 item.

## 7. Login admin

- URL: <http://localhost/admin>
- Email: nilai `ADMIN_EMAIL` (default `admin@example.com`)
- Password: nilai `ADMIN_PASSWORD` (default `change_me_to_secure_password`)

Ubah di root `.env` (atau environment compose) sebelum `docker compose up -d --build`.
Password hanya dibuat bila akun belum ada; untuk menggantinya setelah akun terbentuk,
ubah langsung lewat database/seed manual (seed tidak pernah me-reset password).

## 8. Pengujian dengan database kosong (volume terpisah)

```bash
FRONTEND_PORT=8080 docker compose -f docker-compose.yml -f docker-compose.fresh-test.yml -p agencyfresh up -d --build
# → migration diterapkan dari nol, seed mengisi seluruh section, website jalan di http://localhost:8080
FRONTEND_PORT=8080 docker compose -f docker-compose.yml -f docker-compose.fresh-test.yml -p agencyfresh ps
SITE_URL=http://localhost:8080 npm run verify:site

# bersihkan (hanya volume pengujian agencyfresh_*)
FRONTEND_PORT=8080 docker compose -f docker-compose.yml -f docker-compose.fresh-test.yml -p agencyfresh down -v
```

Volume pengguna `agency_postgres_data` / `agency_uploads_data` tidak disentuh oleh pengujian ini.

## 9. Troubleshooting

| Gejala | Penanganan |
|---|---|
| `docker compose logs backend` menampilkan error migration | Periksa `DATABASE_URL`, pastikan `db` healthy, jalankan `docker compose exec backend npx prisma migrate status` |
| Seed gagal: `Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars)` | Set kedua variabel di root `.env` lalu `docker compose up -d --build backend` |
| Konten kosong padahal container healthy | Jalankan manual `docker compose exec backend node prisma/seed.js`, lalu cek `GET /api/public/home` |
| Halaman putih tanpa konten | Buka tab Network: pastikan `/assets/*.js` bernilai 200; periksa `docker compose logs frontend` |
| Admin login 401 | Pastikan `ADMIN_EMAIL`/`ADMIN_PASSWORD` sama dengan yang dipakai saat akun dibuat pertama kali |
