export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET,
  uploadDir: process.env.UPLOAD_DIR ?? './uploads',
  isProd: process.env.NODE_ENV === 'production',
}
