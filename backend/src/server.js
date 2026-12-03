import 'dotenv/config.js'
import app from './app.js'
import { env } from './config/env.js'

if (!env.jwtSecret || env.jwtSecret.length < 16) {
  console.error('JWT_SECRET is missing or too short (min 16 characters). Set it in backend/.env')
  process.exit(1)
}
app.listen(env.port, () => console.log(`API listening on http://localhost:${env.port}`))
