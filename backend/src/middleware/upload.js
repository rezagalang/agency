import multer from 'multer'
import path from 'node:path'
import fs from 'node:fs'
import crypto from 'node:crypto'
import sharp from 'sharp'
import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'

const ACCEPTED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024 // batas file asli yang diunggah
const MAX_WIDTH = 1920 // gambar lebih lebar dikecilkan; yang lebih kecil tidak diperbesar
const WEBP_QUALITY = 80

export const uploadDir = path.resolve(env.uploadDir)
fs.mkdirSync(uploadDir, { recursive: true })

// File ditahan di memori dulu, lalu dikompres ke WebP oleh optimizeImage (tidak ada file asli yang tersimpan).
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    ACCEPTED.has(file.mimetype) ? cb(null, true) : cb(httpError(400, 'Hanya gambar JPG, PNG, WebP, atau GIF yang diperbolehkan', 'INVALID_FILE')),
})

// Pasang setelah upload.single(): ubah ke WebP (GIF animasi tetap animasi), perkecil bila > 1920 px,
// simpan ke uploadDir, lalu perbarui req.file agar route tinggal membaca filename/mimetype/size.
export async function optimizeImage(req, _res, next) {
  if (!req.file) return next()
  try {
    const filename = `${crypto.randomUUID()}.webp`
    const info = await sharp(req.file.buffer, { animated: true, limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toFile(path.join(uploadDir, filename))
    req.file.filename = filename
    req.file.mimetype = 'image/webp'
    req.file.size = info.size
    req.file.originalname = `${path.parse(req.file.originalname).name}.webp`
    req.file.buffer = undefined
    next()
  } catch {
    next(httpError(400, 'File bukan gambar yang valid', 'INVALID_FILE'))
  }
}