import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { httpError } from '../utils/httpError.js'
import { normalizeFooter } from '../utils/footer.js'
import { rateLimit } from '../middleware/rateLimit.js'
import { defaultTerms } from '../config/terms.js'
import { ABOUT_KEYS, aboutDefaults } from '../config/aboutDefaults.js'
import { contactDefaults } from '../config/contactDefaults.js'

const router = Router()
const live = { where: { published: true }, orderBy: { sortOrder: 'asc' } }
const fmtDate = (d) => new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' }).format(d)
const postCard = (p) => ({ id: p.id, title: p.title, slug: p.slug, category: p.category, date: fmtDate(p.publishedAt), image: p.image })

// Bentuknya sama persis dengan frontend/src/data/homeContent.js
router.get('/home', async (_req, res) => {
  const [sections, heroSlides, settings, trust, services, clients, benefits, stats, cases, partners, posts, social, nav] = await Promise.all([
    prisma.section.findMany({ where: { published: true } }),
    prisma.heroSlide.findMany({ ...live, take: 5 }),
    prisma.setting.findMany(),
    prisma.trustIndicator.findMany(live),
    prisma.service.findMany(live),
    prisma.targetClient.findMany(live),
    prisma.benefit.findMany(live),
    prisma.stat.findMany(live),
    prisma.caseStudy.findMany(live),
    prisma.partner.findMany(live),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: 'desc' }, take: 4 }),
    prisma.socialLink.findMany(live),
    prisma.navItem.findMany({
      where: { location: 'header', parentId: null, published: true },
      orderBy: { sortOrder: 'asc' },
      include: { children: { where: { published: true }, orderBy: { sortOrder: 'asc' } } },
    }),
  ])
  const s = Object.fromEntries(sections.map((x) => [x.key, x.content]))
  const st = Object.fromEntries(settings.map((x) => [x.key, x.value]))
  const withItems = (intro, extra) => (intro ? { ...intro, ...extra } : null)

  res.json({
    nav: nav.map((n) => ({
      id: n.id, label: n.label, href: n.href,
      // Dropdown Services otomatis dari tabel Service (published, urut sortOrder)
      children: n.href === '/services'
        ? [{ id: 'all-services', label: 'Semua layanan', href: '/services' }, ...services.map((x) => ({ id: x.id, label: x.title, href: `/services/${x.slug}` }))]
        : n.children.map((c) => ({ id: c.id, label: c.label, href: c.href })),
    })),
    // Slide hero dari tabel HeroSlide; jika belum ada, pakai gambar tunggal lama di Section hero.
    hero: s.hero
      ? {
          ...s.hero,
          slides: heroSlides.length
            ? heroSlides.map(({ id, image, alt }) => ({ id, image, alt: alt ?? '' }))
            : s.hero.image ? [{ id: 'default', image: s.hero.image, alt: '' }] : [],
        }
      : null,
    trust: trust.map(({ id, icon, text }) => ({ id, icon, text })),
    services: withItems(s.servicesIntro, { items: services.map(({ id, title, slug, description, image }) => ({ id, title, slug, description, image })) }),
    about: s.about ?? null,
    targetClients: withItems(s.targetClientsIntro, { items: clients.map(({ id, icon, title, description }) => ({ id, icon, title, description })) }),
    benefits: withItems(s.benefitsIntro, { items: benefits.map(({ id, title, description }) => ({ id, title, description })), testimonial: s.testimonial ?? null }),
    expertise: withItems(s.expertise, { stats: stats.map(({ id, value, label }) => ({ id, value, label })) }),
    caseStudies: withItems(s.casesIntro, { items: cases.map((c) => ({ id: c.id, headline: c.headline, description: c.description, name: c.clientName, role: c.clientRole, photo: c.photo })) }),
    cta: s.cta ?? null,
    partners: withItems(s.partnersIntro, { items: partners.map(({ id, name, logo, url }) => ({ id, name, logo, url })) }),
    blog: withItems(s.blogIntro, { items: posts.map(postCard) }),
    footer: st.footer
      ? {
          ...normalizeFooter(st.footer),
          // Kolom Services otomatis dari tabel Service (published, urut sortOrder)
          services: services.map((x) => ({ label: x.title, href: `/services/${x.slug}` })),
          social: social.map(({ platform, url }) => ({ platform, url })),
        }
      : null,
    general: st.general ?? null,
    branding: st.branding ?? null,
    seo: st.seo ?? null,
  })
})

// Halaman About: tiap blok = Section (aboutIntro, aboutStats, ...) + daftar tim & milestone.
// Section yang belum pernah disimpan memakai default; section yang di-unpublish di admin -> null (disembunyikan).
router.get('/about', async (_req, res) => {
  const [rows, team, milestones] = await Promise.all([
    prisma.section.findMany({ where: { key: { in: ABOUT_KEYS } } }),
    prisma.teamMember.findMany(live),
    prisma.milestone.findMany(live),
  ])
  const byKey = Object.fromEntries(rows.map((r) => [r.key, r]))
  const pick = (key) => {
    const row = byKey[key]
    if (!row) return aboutDefaults[key]
    return row.published ? { ...aboutDefaults[key], ...row.content } : null
  }
  const withItems = (section, items) => (section ? { ...section, items } : null)

  res.json({
    intro: pick('aboutIntro'),
    stats: pick('aboutStats'),
    philosophy: pick('aboutPhilosophy'),
    why: pick('aboutWhy'),
    team: withItems(pick('aboutTeam'), team.map(({ id, name, role, photo }) => ({ id, name, role, photo }))),
    history: withItems(pick('aboutHistory'), milestones.map(({ id, year, title, body, image }) => ({ id, year, title, body, image }))),
    cta: pick('aboutCta'),
  })
})

router.get('/terms', async (_req, res) => {
  const row = await prisma.setting.findUnique({ where: { key: 'terms' } })
  const v = row?.value
  res.json(Array.isArray(v?.sections) && v.sections.length ? v : defaultTerms)
})

router.get('/services', async (_req, res) => {
  const rows = await prisma.service.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' } })
  res.json({ items: rows })
})

router.get('/services/:slug', async (req, res) => {
  const row = await prisma.service.findFirst({ where: { slug: req.params.slug, published: true } })
  if (!row) throw httpError(404, 'Layanan tidak ditemukan', 'NOT_FOUND')
  res.json(row)
})

router.get('/case-studies', async (_req, res) => {
  const rows = await prisma.caseStudy.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' } })
  res.json({ items: rows.map((c) => ({ id: c.id, headline: c.headline, description: c.description, name: c.clientName, role: c.clientRole, photo: c.photo })) })
})

const caseCats = { where: { published: true }, orderBy: { sortOrder: 'asc' }, select: { id: true, name: true, slug: true } }

router.get('/cases', async (_req, res) => {
  const [cats, rows] = await Promise.all([
    prisma.caseCategory.findMany({ ...live, include: { cases: { where: { published: true }, select: { id: true } } } }),
    prisma.caseProject.findMany({ ...live, include: { categories: caseCats } }),
  ])
  res.json({
    categories: cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug, count: c.cases.length })),
    items: rows.map((r) => ({ id: r.id, title: r.title, slug: r.slug, description: r.description, image: r.image, categories: r.categories })),
  })
})

router.get('/cases/:slug', async (req, res) => {
  const r = await prisma.caseProject.findFirst({ where: { slug: req.params.slug, published: true }, include: { categories: caseCats } })
  if (!r) throw httpError(404, 'Studi kasus tidak ditemukan', 'NOT_FOUND')
  res.json({
    id: r.id, title: r.title, slug: r.slug, description: r.description, image: r.image,
    industry: r.industry, location: r.location, website: r.website, clientAbout: r.clientAbout,
    challengesIntro: r.challengesIntro, challenges: Array.isArray(r.challenges) ? r.challenges : [],
    approachIntro: r.approachIntro, approach: Array.isArray(r.approach) ? r.approach : [],
    results: r.results, categories: r.categories,
  })
})

router.get('/blog-posts', async (_req, res) => {
  const rows = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: 'desc' } })
  res.json({ items: rows.map(postCard) })
})

router.get('/blog-posts/:slug', async (req, res) => {
  const row = await prisma.blogPost.findFirst({ where: { slug: req.params.slug, published: true } })
  if (!row) throw httpError(404, 'Artikel tidak ditemukan', 'NOT_FOUND')
  res.json({ ...row, date: fmtDate(row.publishedAt) })
})

// Pencarian publik lintas konten: services, case studies, dan blog. Dipaginasi di sisi server.
const SEARCH_PER_PAGE = 12
const plain = (t) => String(t ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
const snippet = (t, n = 200) => { const x = plain(t); return x.length > n ? `${x.slice(0, n).trimEnd()}…` : x }
const has = (field, q) => ({ [field]: { contains: q, mode: 'insensitive' } })

router.get('/search', async (req, res) => {
  const { q, page } = z.object({
    q: z.string().trim().max(100).catch(''),
    page: z.coerce.number().int().min(1).max(1000).catch(1),
  }).parse(req.query)
  if (!q) return res.json({ query: '', total: 0, page: 1, pages: 0, perPage: SEARCH_PER_PAGE, items: [] })

  const [services, cases, posts] = await Promise.all([
    prisma.service.findMany({ where: { published: true, OR: [has('title', q), has('description', q)] }, orderBy: { sortOrder: 'asc' } }),
    prisma.caseProject.findMany({ where: { published: true, OR: [has('title', q), has('description', q), has('clientAbout', q), has('results', q)] }, orderBy: { sortOrder: 'asc' } }),
    prisma.blogPost.findMany({ where: { published: true, OR: [has('title', q), has('excerpt', q), has('body', q)] }, orderBy: { publishedAt: 'desc' } }),
  ])

  const all = [
    ...services.map((r) => ({ type: 'service', title: r.title, excerpt: snippet(r.description), image: r.image, url: `/services/${r.slug}` })),
    ...cases.map((r) => ({ type: 'case', title: r.title, excerpt: snippet(r.description), image: r.image, url: `/case-studies/${r.slug}` })),
    ...posts.map((r) => ({ type: 'blog', title: r.title, excerpt: snippet(r.excerpt || r.body), image: r.image, url: `/blog/${r.slug}` })),
  ]
  // Judul yang memuat kata kunci diurutkan lebih dulu; urutan lain tetap stabil.
  const needle = q.toLowerCase()
  const ranked = all.map((it, i) => ({ it, i, hit: it.title.toLowerCase().includes(needle) ? 0 : 1 })).sort((a, b) => a.hit - b.hit || a.i - b.i).map((x) => x.it)

  const pages = Math.ceil(ranked.length / SEARCH_PER_PAGE)
  const cur = Math.min(page, Math.max(pages, 1))
  res.json({ query: q, total: ranked.length, page: cur, pages, perPage: SEARCH_PER_PAGE, items: ranked.slice((cur - 1) * SEARCH_PER_PAGE, cur * SEARCH_PER_PAGE) })
})

// Teks halaman Contact (judul, heading, kartu form, jam kerja). Telepon/email/alamat/sosial ada di /home → footer.
router.get('/contact-page', async (_req, res) => {
  const row = await prisma.section.findUnique({ where: { key: 'contactPage' } })
  res.json({ ...contactDefaults, ...(row?.content ?? {}) })
})

// Formulir Contact: disimpan ke database (dibaca di admin → Messages). Dibatasi per IP agar tidak jadi sasaran spam.
const contactBody = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(50).optional(),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1).max(5000),
  consent: z.literal(true), // persetujuan privacy policy & terms wajib
})
router.post('/contact', rateLimit({ windowMs: 10 * 60_000, max: 8 }), async (req, res) => {
  const { consent: _consent, phone, company, ...rest } = contactBody.parse(req.body)
  const row = await prisma.contactMessage.create({ data: { ...rest, phone: phone || null, company: company || null } })
  res.status(201).json({ ok: true, id: row.id })
})

export default router