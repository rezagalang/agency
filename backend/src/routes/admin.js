import { Router } from 'express'
import { z } from 'zod'
import fs from 'node:fs/promises'
import path from 'node:path'
import { prisma } from '../lib/prisma.js'
import { requireAuth } from '../middleware/auth.js'
import { upload, optimizeImage, uploadDir } from '../middleware/upload.js'
import { crudRouter } from '../utils/crud.js'
import { normalizeFooter } from '../utils/footer.js'
import { defaultTerms } from '../config/terms.js'
import { httpError } from '../utils/httpError.js'
import { schemas, SECTION_KEYS, SETTING_KEYS, jsonObject } from '../schemas/content.js'

const router = Router()
router.use(requireAuth)

// Modul daftar (CRUD + reorder + publish/unpublish lewat field `published`)
const modules = {
  'hero-slides': { model: 'heroSlide', schema: schemas.heroSlide, searchField: 'alt', maxItems: 5 },
  'services': { model: 'service', schema: schemas.service, searchField: 'title' },
  'trust-indicators': { model: 'trustIndicator', schema: schemas.trustIndicator, searchField: 'text' },
  'target-clients': { model: 'targetClient', schema: schemas.targetClient, searchField: 'title' },
  'benefits': { model: 'benefit', schema: schemas.benefit, searchField: 'title' },
  'stats': { model: 'stat', schema: schemas.stat, searchField: 'label' },
  'case-studies': { model: 'caseStudy', schema: schemas.caseStudy, searchField: 'headline' },
  'cases': {
    model: 'caseProject', schema: schemas.caseProject, searchField: 'title',
    include: { categories: { select: { id: true } } },
    out: ({ categories, ...row }) => ({ ...row, categoryIds: categories.map((c) => c.id) }),
    inData: ({ categoryIds, ...rest }, mode) => (categoryIds === undefined ? rest : {
      ...rest,
      categories: mode === 'create' ? { connect: categoryIds.map((id) => ({ id })) } : { set: categoryIds.map((id) => ({ id })) },
    }),
  },
  'case-categories': { model: 'caseCategory', schema: schemas.caseCategory, searchField: 'name' },
  'partners': { model: 'partner', schema: schemas.partner, searchField: 'name' },
  'blog-posts': { model: 'blogPost', schema: schemas.blogPost, searchField: 'title', orderBy: { publishedAt: 'desc' } },
  'team-members': { model: 'teamMember', schema: schemas.teamMember, searchField: 'name' },
  'milestones': { model: 'milestone', schema: schemas.milestone, searchField: 'title' },
  'social-links': { model: 'socialLink', schema: schemas.socialLink, searchField: 'platform' },
  'nav-items': { model: 'navItem', schema: schemas.navItem, searchField: 'label' },
}
for (const [path_, cfg] of Object.entries(modules)) router.use(`/${path_}`, crudRouter(cfg))

// Dashboard: jumlah data per modul.
// Jangan pakai '/stats' — itu sudah dipakai modul Statistics (CRUD) di atas dan akan menimpanya.
router.get('/dashboard', async (_req, res) => {
  const entries = await Promise.all(Object.entries(modules).map(async ([k, c]) => [k, await prisma[c.model].count()]))
  res.json(Object.fromEntries(entries))
})

// Section (hero, about, CTA, dst.) — konten JSON per key
const keyOf = (list) => z.enum(list)
router.get('/sections', async (_req, res) => res.json(await prisma.section.findMany({ orderBy: { sortOrder: 'asc' } })))
router.get('/sections/:key', async (req, res) => {
  const key = keyOf(SECTION_KEYS).parse(req.params.key)
  res.json(await prisma.section.findUnique({ where: { key } }) ?? { key, content: {}, published: true })
})
router.put('/sections/:key', async (req, res) => {
  const key = keyOf(SECTION_KEYS).parse(req.params.key)
  const { content, published } = z.object({ content: jsonObject, published: z.boolean().optional() }).parse(req.body)
  res.json(await prisma.section.upsert({
    where: { key },
    update: { content, ...(published !== undefined && { published }) },
    create: { key, content, published: published ?? true, sortOrder: SECTION_KEYS.indexOf(key) },
  }))
})

// Pengaturan situs (general, branding, seo, footer, contact)
router.get('/settings/:key', async (req, res) => {
  const key = keyOf(SETTING_KEYS).parse(req.params.key)
  const row = await prisma.setting.findUnique({ where: { key } }) ?? { key, value: {} }
  if (key === 'terms' && !Array.isArray(row.value?.sections)) return res.json({ ...row, value: defaultTerms })
  res.json(key === 'footer' ? { ...row, value: normalizeFooter(row.value) } : row)
})
router.put('/settings/:key', async (req, res) => {
  const key = keyOf(SETTING_KEYS).parse(req.params.key)
  const { value } = z.object({ value: jsonObject }).parse(req.body)
  res.json(await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } }))
})

// Media: upload, daftar, hapus. "Ganti gambar" = upload baru lalu pilih di form (path lama bisa dihapus).
router.get('/media', async (req, res) => {
  const { page, pageSize } = z.object({ page: z.coerce.number().int().min(1).default(1), pageSize: z.coerce.number().int().min(1).max(100).default(24) }).parse(req.query)
  const [items, total] = await Promise.all([
    prisma.media.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.media.count(),
  ])
  res.json({ items, total, page, pageSize })
})
router.post('/media', upload.single('file'), optimizeImage, async (req, res) => {
  if (!req.file) throw httpError(400, 'Pilih gambar untuk diunggah', 'NO_FILE')
  const alt = typeof req.body.alt === 'string' ? req.body.alt.slice(0, 200) : null
  const media = await prisma.media.create({
    data: { filename: req.file.originalname.slice(0, 200), path: `/uploads/${req.file.filename}`, mimeType: req.file.mimetype, size: req.file.size, alt },
  })
  res.status(201).json(media)
})
router.delete('/media/:id', async (req, res) => {
  const media = await prisma.media.findUniqueOrThrow({ where: { id: req.params.id } })
  await prisma.media.delete({ where: { id: media.id } })
  await fs.unlink(path.join(uploadDir, path.basename(media.path))).catch(() => {})
  res.status(204).end()
})

// Pesan masuk dari formulir Contact: daftar (terbaru dulu), tandai dibaca/belum, hapus.
router.get('/messages', async (req, res) => {
  const { page, pageSize, unread } = z.object({
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
    unread: z.enum(['true', 'false']).optional(),
  }).parse(req.query)
  const where = unread === 'true' ? { read: false } : {}
  const [items, total, unreadCount] = await Promise.all([
    prisma.contactMessage.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.contactMessage.count({ where }),
    prisma.contactMessage.count({ where: { read: false } }),
  ])
  res.json({ items, total, unread: unreadCount, page, pageSize })
})
router.patch('/messages/:id', async (req, res) => {
  const { read } = z.object({ read: z.boolean() }).parse(req.body)
  res.json(await prisma.contactMessage.update({ where: { id: req.params.id }, data: { read } }))
})
router.delete('/messages/:id', async (req, res) => {
  await prisma.contactMessage.delete({ where: { id: req.params.id } })
  res.status(204).end()
})

export default router