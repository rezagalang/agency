import { Router } from 'express'
import { z } from 'zod'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'
import { env } from '../config/env.js'
import { httpError } from '../utils/httpError.js'
import { requireAuth } from '../middleware/auth.js'
import { rateLimit } from '../middleware/rateLimit.js'

const router = Router()
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10) // waktu respons sama untuk email tak dikenal
const loginSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(200) })
const cookieOpts = { httpOnly: true, sameSite: 'lax', secure: env.isProd, path: '/' }

router.post('/login', rateLimit({ windowMs: 15 * 60_000, max: 10 }), async (req, res) => {
  const { email, password } = loginSchema.parse(req.body)
  const user = await prisma.user.findUnique({ where: { email } })
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH)
  if (!user || !ok) throw httpError(401, 'Email or password is incorrect', 'INVALID_CREDENTIALS')
  const token = jwt.sign({ role: user.role }, env.jwtSecret, { subject: user.id, expiresIn: '7d' })
  res.cookie('token', token, { ...cookieOpts, maxAge: 7 * 24 * 3600_000 })
  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } })
})

router.post('/logout', (_req, res) => {
  res.clearCookie('token', cookieOpts)
  res.status(204).end()
})

router.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { id: true, email: true, name: true, role: true } })
  if (!user) throw httpError(401, 'Account no longer exists', 'UNAUTHENTICATED')
  res.json({ user })
})

export default router
