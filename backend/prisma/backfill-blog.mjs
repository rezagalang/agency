// Backfill: isi body/excerpt blog yang kosong dari seedData. Hanya menyentuh
// baris dengan body NULL/kosong — tidak pernah menimpa konten yang sudah ada.
import { PrismaClient } from '@prisma/client'
import { homeContent as h } from './seedData.js'

const prisma = new PrismaClient()
const bySlug = new Map(h.blog.items.map((p) => [p.slug, p]))
let updated = 0
for (const row of await prisma.blogPost.findMany({ select: { id: true, slug: true, body: true, excerpt: true } })) {
  const src = bySlug.get(row.slug)
  if (!src) continue
  const needsBody = !row.body && src.body
  const needsExcerpt = !row.excerpt && src.excerpt
  if (!needsBody && !needsExcerpt) continue
  await prisma.blogPost.update({
    where: { id: row.id },
    data: { ...(needsBody ? { body: src.body } : {}), ...(needsExcerpt ? { excerpt: src.excerpt } : {}) },
  })
  updated++
  console.log('backfilled:', row.slug)
}
console.log(`done: ${updated} row(s) updated`)
await prisma.$disconnect()
