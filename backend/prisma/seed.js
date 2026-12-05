import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { homeContent as h } from './seedData.js'
import { defaultTerms } from '../src/config/terms.js'
import { caseCategories, caseProjects } from './caseData.js'
import { aboutDefaults, aboutTeamMembers, aboutMilestones } from '../src/config/aboutDefaults.js'

const prisma = new PrismaClient()
const strip = ({ items, testimonial, stats, ...rest }) => rest

async function seedList(model, rows) {
  if ((await prisma[model].count()) > 0) return // jangan timpa data yang sudah diedit di admin
  await prisma[model].createMany({ data: rows.map((r, i) => ({ ...r, sortOrder: i })) })
}

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 10) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in backend/.env')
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
  }
  let order = 0
  for (const [key, content] of Object.entries(sections)) {
    await prisma.section.upsert({ where: { key }, update: {}, create: { key, content, sortOrder: order++ } })
  }

  const { social, services: _autoServices, ...footer } = h.footer
  await prisma.setting.upsert({ where: { key: 'footer' }, update: {}, create: { key: 'footer', value: footer } })
  await prisma.setting.upsert({ where: { key: 'terms' }, update: {}, create: { key: 'terms', value: defaultTerms } })
  await prisma.setting.upsert({ where: { key: 'seo' }, update: {}, create: { key: 'seo', value: { title: 'Business — Financial guidance for your business', description: h.hero.description } } })
  await prisma.setting.upsert({ where: { key: 'general' }, update: {}, create: { key: 'general', value: { siteName: 'Business', ctaLabel: 'Book a consultation', ctaHref: '/contact' } } })

  await seedList('trustIndicator', h.trust)
  await seedList('service', h.services.items.map(({ id, ...r }) => r))
  await seedList('targetClient', h.targetClients.items.map(({ id, ...r }) => r))
  await seedList('benefit', h.benefits.items.map(({ id, ...r }) => r))
  await seedList('stat', h.expertise.stats.map(({ id, ...r }) => r))
  await seedList('caseStudy', h.caseStudies.items.map((c) => ({ headline: c.headline, description: c.description, clientName: c.name, clientRole: c.role, photo: c.photo })))
  await seedList('partner', h.partners.items.map((p) => ({ name: p.name, logo: p.logo })))
  await seedList('blogPost', h.blog.items.map((p) => ({ title: p.title, slug: p.slug, category: p.category, publishedAt: new Date(`${p.date} UTC`), image: p.image, excerpt: p.excerpt ?? null, body: p.body ?? null })))
  await seedList('teamMember', aboutTeamMembers)
  await seedList('milestone', aboutMilestones)
  await seedList('socialLink', social.map((platform) => ({ platform, url: 'https://example.com' })))
  await seedList('navItem', [
    { label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Services', href: '/services' },
    { label: 'Case Studies', href: '/case-studies' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' },
  ])
  // Halaman Case studies: hanya diisi saat kategori dan case study masih kosong (tidak menimpa data admin)
  if ((await prisma.caseCategory.count()) === 0 && (await prisma.caseProject.count()) === 0) {
    for (const [i, c] of caseCategories.entries()) await prisma.caseCategory.create({ data: { ...c, sortOrder: i } })
    for (const [i, { categories, ...c }] of caseProjects.entries()) {
      await prisma.caseProject.create({ data: { ...c, sortOrder: i, categories: { connect: categories.map((slug) => ({ slug })) } } })
    }
  }
  console.log('Seed selesai. Login admin:', email)
}

main().catch((e) => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())