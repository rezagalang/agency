import express from 'express'
import { z } from 'zod'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import path from 'node:path'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

z.config(z.locales.id()) // pesan validasi Zod dalam Bahasa Indonesia

const app = express()
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: env.clientOrigin, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.use('/uploads', express.static(path.resolve(env.uploadDir)))
app.use('/api', routes)
app.use(notFound)
app.use(errorHandler)

export default app
