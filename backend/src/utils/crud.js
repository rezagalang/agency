import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'

const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().optional(),
  published: z.enum(['true', 'false']).optional(),
})

// Satu pabrik CRUD untuk semua modul daftar: list+search+filter+pagination, create, update, delete, reorder.
export function crudRouter({ model, schema, searchField, orderBy = { sortOrder: 'asc' } }) {
  const r = Router()
  const db = () => prisma[model]

  r.get('/', async (req, res) => {
    const { page, pageSize, q, published } = listQuery.parse(req.query)
    const where = {}
    if (q && searchField) where[searchField] = { contains: q, mode: 'insensitive' }
    if (published) where.published = published === 'true'
    const [items, total] = await Promise.all([
      db().findMany({ where, orderBy, skip: (page - 1) * pageSize, take: pageSize }),
      db().count({ where }),
    ])
    res.json({ items, total, page, pageSize })
  })

  r.post('/reorder', async (req, res) => {
    const { ids } = z.object({ ids: z.array(z.string()).min(1).max(500) }).parse(req.body)
    await prisma.$transaction(ids.map((id, i) => db().update({ where: { id }, data: { sortOrder: i } })))
    res.json({ ok: true })
  })

  r.get('/:id', async (req, res) => res.json(await db().findUniqueOrThrow({ where: { id: req.params.id } })))

  r.post('/', async (req, res) => {
    const data = schema.parse(req.body)
    if (data.sortOrder === undefined) {
      const last = await db().findFirst({ orderBy: { sortOrder: 'desc' }, select: { sortOrder: true } })
      data.sortOrder = (last?.sortOrder ?? -1) + 1
    }
    res.status(201).json(await db().create({ data }))
  })

  r.patch('/:id', async (req, res) => {
    const data = schema.partial().parse(req.body)
    res.json(await db().update({ where: { id: req.params.id }, data }))
  })

  r.delete('/:id', async (req, res) => {
    await db().delete({ where: { id: req.params.id } })
    res.status(204).end()
  })

  return r
}
