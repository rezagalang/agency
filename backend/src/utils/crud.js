import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { httpError } from './httpError.js'

const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().optional(),
  published: z.enum(['true', 'false']).optional(),
})

// Satu pabrik CRUD untuk semua modul daftar: list+search+filter+pagination, create, update, delete, reorder.
// maxItems (opsional): batas jumlah item; create ditolak (400 LIMIT_REACHED) jika sudah penuh.
// Hook opsional untuk modul dengan relasi: include (relasi yang dimuat), out (bentuk respons), inData (bentuk data tulis).
export function crudRouter({ model, schema, searchField, orderBy = { sortOrder: 'asc' }, maxItems, include, out = (row) => row, inData = (data) => data }) {
  const r = Router()
  const db = () => prisma[model]
  const inc = include ? { include } : {}

  r.get('/', async (req, res) => {
    const { page, pageSize, q, published } = listQuery.parse(req.query)
    const where = {}
    if (q && searchField) where[searchField] = { contains: q, mode: 'insensitive' }
    if (published) where.published = published === 'true'
    const [items, total] = await Promise.all([
      db().findMany({ where, orderBy, skip: (page - 1) * pageSize, take: pageSize, ...inc }),
      db().count({ where }),
    ])
    res.json({ items: items.map(out), total, page, pageSize })
  })

  r.post('/reorder', async (req, res) => {
    const { ids } = z.object({ ids: z.array(z.string()).min(1).max(500) }).parse(req.body)
    await prisma.$transaction(ids.map((id, i) => db().update({ where: { id }, data: { sortOrder: i } })))
    res.json({ ok: true })
  })

  r.get('/:id', async (req, res) => res.json(out(await db().findUniqueOrThrow({ where: { id: req.params.id }, ...inc }))))

  r.post('/', async (req, res) => {
    const data = schema.parse(req.body)
    if (maxItems && (await db().count()) >= maxItems) throw httpError(400, `Maksimal ${maxItems} item`, 'LIMIT_REACHED')
    if (data.sortOrder === undefined) {
      const last = await db().findFirst({ orderBy: { sortOrder: 'desc' }, select: { sortOrder: true } })
      data.sortOrder = (last?.sortOrder ?? -1) + 1
    }
    res.status(201).json(out(await db().create({ data: inData(data, 'create'), ...inc })))
  })

  r.patch('/:id', async (req, res) => {
    const data = schema.partial().parse(req.body)
    res.json(out(await db().update({ where: { id: req.params.id }, data: inData(data, 'update'), ...inc })))
  })

  r.delete('/:id', async (req, res) => {
    await db().delete({ where: { id: req.params.id } })
    res.status(204).end()
  })

  return r
}