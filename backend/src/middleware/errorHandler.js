import { ZodError } from 'zod'
import multer from 'multer'

export function notFound(req, res) {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: `Rute ${req.method} ${req.path} tidak ditemukan` } })
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Input tidak valid', details: err.flatten() } })
  }
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: { code: 'UPLOAD_ERROR', message: err.code === 'LIMIT_FILE_SIZE' ? 'Ukuran gambar maksimal 2 MB' : err.message } })
  }
  if (err.code === 'P2002') return res.status(409).json({ error: { code: 'DUPLICATE', message: 'Data dengan nilai ini sudah ada' } })
  if (err.code === 'P2025') return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Data tidak ditemukan' } })
  const status = err.status ?? 500
  if (status === 500) console.error(err)
  res.status(status).json({ error: { code: err.code ?? 'SERVER_ERROR', message: status === 500 ? 'Terjadi kesalahan' : err.message } })
}