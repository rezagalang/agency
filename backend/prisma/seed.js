import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { homeContent as h } from './seedData.js'
import { defaultTerms } from '../src/config/terms.js'
import { caseCategories, caseProjects } from './caseData.js'
import { aboutDefaults, aboutTeamMembers, aboutMilestones } from '../src/config/aboutDefaults.js'
import { contactDefaults } from '../src/config/contactDefaults.js'

const prisma = new PrismaClient()
// --force (npm run db:seed:force): timpa semua konten dengan data awal Bahasa Indonesia.
// PERHATIAN: konten yang sudah diedit di admin (termasuk gambar yang dipilih) akan hilang.
// Pengguna admin, pustaka media, dan pesan kontak tidak disentuh.
const FORCE = process.argv.includes('--force')
const strip = ({ items, testimonial, stats, ...rest }) => rest

async function seedList(model, rows) {
  if (FORCE) await prisma[model].deleteMany()
  else if ((await prisma[model].count()) > 0) return // jangan timpa data yang sudah diedit di admin
  await prisma[model].createMany({ data: rows.map((r, i) => ({ ...r, sortOrder: i })) })
}

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 10) throw new Error('Isi ADMIN_EMAIL dan ADMIN_PASSWORD (min. 10 karakter) di backend/.env')
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: 'Administrator', passwordHash: await bcrypt.hash(password, 12) },
  })

  const sections = {
    hero: h.hero, servicesIntro: strip(h.services), about: h.about, targetClientsIntro: strip(h.targetClients),
    benefitsIntro: strip(h.benefits), testimonial: h.benefits.testimonial, expertise: strip(h.expertise),
    casesIntro: strip(h.caseStudies), cta: h.cta, partnersIntro: strip(h.partners), blogIntro: strip(h.blog),
    ...aboutDefaults, // halaman About
    contactPage: contactDefaults, // halaman Kontak
  }
  let order = 0
  for (const [key, content] of Object.entries(sections)) {
    await prisma.section.upsert({ where: { key }, update: FORCE ? { content } : {}, create: { key, content, sortOrder: order++ } })
  }

  const { social, services: _autoServices, ...footer } = h.footer
  await prisma.setting.upsert({ where: { key: 'footer' }, update: FORCE ? { value: footer } : {}, create: { key: 'footer', value: footer } })
  await prisma.setting.upsert({ where: { key: 'terms' }, update: FORCE ? { value: defaultTerms } : {}, create: { key: 'terms', value: defaultTerms } })
  const seo = { title: 'Agenxi — Panduan keuangan untuk bisnis Anda', description: h.hero.description }
  const general = { siteName: 'Agenxi', ctaLabel: 'Jadwalkan konsultasi', ctaHref: '/contact' }
  await prisma.setting.upsert({ where: { key: 'seo' }, update: FORCE ? { value: seo } : {}, create: { key: 'seo', value: seo } })
  await prisma.setting.upsert({ where: { key: 'general' }, update: FORCE ? { value: general } : {}, create: { key: 'general', value: general } })

  await seedList('heroSlide', h.hero.image ? [{ image: h.hero.image, alt: null }] : [])
  await seedList('trustIndicator', h.trust)
  await seedList('service', h.services.items.map(({ id, ...r }) => r))
  await seedList('targetClient', h.targetClients.items.map(({ id, ...r }) => r))
  await seedList('benefit', h.benefits.items.map(({ id, ...r }) => r))
  await seedList('stat', h.expertise.stats.map(({ id, ...r }) => r))
  await seedList('caseStudy', h.caseStudies.items.map((c) => ({ headline: c.headline, description: c.description, clientName: c.name, clientRole: c.role, photo: c.photo })))
  await seedList('partner', h.partners.items.map((p) => ({ name: p.name, logo: p.logo })))
  await seedList('blogPost', h.blog.items.map((p) => ({ title: p.title, slug: p.slug, category: p.category, publishedAt: new Date(`${p.date}T00:00:00Z`), image: p.image, excerpt: p.excerpt ?? null, body: p.body ?? null })))
  await seedList('teamMember', aboutTeamMembers)
  await seedList('milestone', aboutMilestones)
  await seedList('socialLink', social.map((platform) => ({ platform, url: 'https://example.com' })))
  await seedList('navItem', [
    { label: 'Beranda', href: '/' }, { label: 'Tentang', href: '/about' }, { label: 'Layanan', href: '/services' },
    { label: 'Studi kasus', href: '/case-studies' }, { label: 'Blog', href: '/blog' }, { label: 'Kontak', href: '/contact' },
  ])
  // Halaman Studi kasus: hanya diisi saat kategori dan studi kasus masih kosong (tidak menimpa data admin)
  if (FORCE) { await prisma.caseProject.deleteMany(); await prisma.caseCategory.deleteMany() }
  if ((await prisma.caseCategory.count()) === 0 && (await prisma.caseProject.count()) === 0) {
    for (const [i, c] of caseCategories.entries()) await prisma.caseCategory.create({ data: { ...c, sortOrder: i } })
    for (const [i, { categories, ...c }] of caseProjects.entries()) {
      await prisma.caseProject.create({ data: { ...c, sortOrder: i, categories: { connect: categories.map((slug) => ({ slug })) } } })
    }
  }
  console.log(FORCE ? 'Seed (force, Bahasa Indonesia) selesai. Login admin:' : 'Seed selesai. Login admin:', email)
}

main().catch((e) => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())