import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'

export function requireAuth(req, _res, next) {
  const token = req.cookies?.token
  if (!token) throw httpError(401, 'Masuk untuk melanjutkan', 'UNAUTHENTICATED')
  try {
    const p = jwt.verify(token, env.jwtSecret)
    req.user = { id: p.sub, role: p.role }
    next()
  } catch {
    throw httpError(401, 'Sesi Anda telah berakhir. Silakan masuk kembali', 'UNAUTHENTICATED')
  }
}
