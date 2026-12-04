#!/bin/sh
# Entry point backend: migrate (prisma migrate deploy) -> seed idempotent -> start server.
# Setiap langkah wajib berhasil; kegagalan menghasilkan pesan error yang jelas dan
# menghentikan container (bukan diam-diam lanjut tanpa konten).
set -e

echo "[entrypoint] (1/3) Menjalankan Prisma migration: npx prisma migrate deploy"
if ! npx prisma migrate deploy; then
  echo "[entrypoint] ERROR: Prisma migration gagal. Periksa DATABASE_URL dan log di atas." >&2
  exit 1
fi

echo "[entrypoint] (2/3) Menjalankan database seed (idempotent): node prisma/seed.js"
if ! node prisma/seed.js; then
  echo "[entrypoint] ERROR: Seed gagal. Konten awal CMS tidak masuk ke database. Periksa ADMIN_EMAIL/ADMIN_PASSWORD dan log di atas." >&2
  exit 1
fi

echo "[entrypoint] (3/3) Menjalankan server backend"
exec node src/server.js
