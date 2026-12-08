import { httpError } from '../utils/httpError.js'

// Pembatas sederhana di memori (cukup untuk 1 instance). Ganti dengan Redis jika scale-out.
export function rateLimit({ windowMs, max }) {
  const hits = new Map()
  return (req, _res, next) => {
    const now = Date.now()
    const rec = hits.get(req.ip)
    if (!rec || rec.reset < now) hits.set(req.ip, { count: 1, reset: now + windowMs })
    else if (++rec.count > max) throw httpError(429, 'Terlalu banyak percobaan. Coba lagi nanti', 'RATE_LIMITED')
    next()
  }
}
