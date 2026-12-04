import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { homeContent as h } from './seedData.js'

const prisma = new PrismaClient()
const strip = ({ items, testimonial, stats, ...rest }) => rest

// Seed aman dijalankan berulang (idempotent):
// - daftar (model biasa) hanya diisi bila tabel masih kosong → tidak ada duplikat,
// - Section/Setting memakai upsert dengan `update: {}` → konten yang sudah diedit admin tidak ditimpa.
async function seedList(model, rows) {
  if ((await prisma[model].count()) > 0) return // jangan timpa data yang sudah diedit di admin
  await prisma[model].createMany({ data: rows.map((r, i) => ({ ...r, sortOrder: i })) })
}

const toDate = (v) => {
  const d = new Date(v)
  if (Number.isNaN(d.getTime())) throw new Error(`Tanggal blog tidak valid: ${v}`)
  return d
}

async function main() {
  // Akun admin dibuat dari environment; tidak pernah ditimpa bila sudah ada
  // (update: {} → password admin tidak di-reset setiap kali container restart).
  const email = process.env.ADMIN_EMAIL?.toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 10) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in environment before seeding')
  }
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: 'Administrator', passwordHash: await bcrypt.hash(password, 12) },
  })

  const sections = {
    hero: h.hero, servicesIntro: strip(h.services), about: h.about, targetClientsIntro: strip(h.targetClients),
    benefitsIntro: strip(h.benefits), testimonial: h.benefits.testimonial, expertise: strip(h.expertise),
    casesIntro: strip(h.caseStudies), cta: h.cta, partnersIntro: strip(h.partners), blogIntro: strip(h.blog),
  }
  let order = 0
  for (const [key, content] of Object.entries(sections)) {
    await prisma.section.upsert({ where: { key }, update: {}, create: { key, content, sortOrder: order++ } })
  }

  const { social, ...footer } = h.footer
  await prisma.setting.upsert({ where: { key: 'footer' }, update: {}, create: { key: 'footer', value: footer } })
  await prisma.setting.upsert({
    where: { key: 'seo' }, update: {},
    create: { key: 'seo', value: { title: 'Business — Panduan Finansial untuk Bisnis Anda', description: h.hero.description } },
  })
  await prisma.setting.upsert({
    where: { key: 'general' }, update: {},
    create: { key: 'general', value: { siteName: 'Business', ctaLabel: 'Konsultasi sekarang', ctaHref: '/contact' } },
  })
  await prisma.setting.upsert({
    where: { key: 'branding' }, update: {},
    create: { key: 'branding', value: { logo: null, logoText: 'Business' } },
  })

  await seedList('trustIndicator', h.trust)
  await seedList('service', h.services.items.map(({ id, ...r }) => r))
  await seedList('targetClient', h.targetClients.items.map(({ id, ...r }) => r))
  await seedList('benefit', h.benefits.items.map(({ id, ...r }) => r))
  await seedList('stat', h.expertise.stats.map(({ id, ...r }) => r))
  await seedList('caseStudy', h.caseStudies.items.map((c) => ({ headline: c.headline, description: c.description, clientName: c.name, clientRole: c.role, photo: c.photo })))
  await seedList('partner', h.partners.items.map((p) => ({ name: p.name, logo: p.logo })))
  await seedList('blogPost', h.blog.items.map((p) => ({
    title: p.title, slug: p.slug, category: p.category, excerpt: p.excerpt ?? null, body: p.body ?? null,
    publishedAt: toDate(p.date), image: p.image,
  })))
  await seedList('socialLink', social.map(({ platform, url }) => ({ platform, url })))
  await seedList('navItem', [
    { label: 'Beranda', href: '/' }, { label: 'Tentang kami', href: '/about' }, { label: 'Layanan', href: '/services' },
    { label: 'Studi kasus', href: '/case-studies' }, { label: 'Blog', href: '/blog' }, { label: 'Kontak', href: '/contact' },
  ])

  const counts = await Promise.all(
    ['section', 'setting', 'trustIndicator', 'service', 'targetClient', 'benefit', 'stat', 'caseStudy', 'partner', 'blogPost', 'socialLink', 'navItem', 'user']
      .map(async (m) => [m, await prisma[m].count()]),
  )
  console.log('Seed selesai (idempotent). Ringkasan:', JSON.stringify(Object.fromEntries(counts)))
  console.log('Admin:', email)
}

main().catch((e) => { console.error('Seed gagal:', e); process.exit(1) }).finally(() => prisma.$disconnect())
