import { z } from 'zod'

const img = z.string().max(500).nullable().optional()
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Gunakan huruf kecil, angka, dan tanda hubung')
const base = { published: z.boolean().optional(), sortOrder: z.number().int().optional() }
const text = (max = 2000) => z.string().trim().min(1).max(max)
const optText = (max = 4000) => z.string().max(max).nullable().optional()
const blocks = z.array(z.object({ heading: z.string().trim().min(1).max(200), body: z.string().max(4000) })).optional()

export const schemas = {
  service: z.object({ title: text(200), slug, description: text(), image: img, ...base }),
  heroSlide: z.object({ image: z.string().trim().min(1).max(500), alt: z.string().max(200).nullable().optional(), ...base }),
  trustIndicator: z.object({ icon: text(60), text: text(200), ...base }),
  targetClient: z.object({ title: text(200), description: text(), icon: text(60), ...base }),
  benefit: z.object({ title: text(200), description: text(), ...base }),
  stat: z.object({ value: text(40), label: text(120), ...base }),
  caseStudy: z.object({ headline: text(200), description: text(), clientName: text(120), clientRole: text(160), photo: img, ...base }),
  caseCategory: z.object({ name: text(80), slug, ...base }),
  caseProject: z.object({
    title: text(200), slug, description: text(), image: img,
    industry: optText(120), location: optText(160), website: z.string().url().nullable().optional(), clientAbout: optText(),
    challengesIntro: optText(), challenges: blocks, approachIntro: optText(), approach: blocks, results: optText(),
    categoryIds: z.array(z.string()).optional(), ...base,
  }),
  partner: z.object({ name: text(120), logo: img, url: z.string().url().nullable().optional(), ...base }),
  blogPost: z.object({
    title: text(200), slug, category: text(60),
    excerpt: z.string().max(600).nullable().optional(), body: z.string().nullable().optional(),
    image: img, publishedAt: z.coerce.date().optional(),
    seoTitle: z.string().max(120).nullable().optional(), seoDesc: z.string().max(300).nullable().optional(), ...base,
  }),
  teamMember: z.object({ name: text(120), role: text(160), photo: img, ...base }),
  milestone: z.object({ year: text(20), title: text(200), body: text(4000), image: img, ...base }),
  socialLink: z.object({ platform: text(40), url: z.string().url(), ...base }),
  navItem: z.object({
    label: text(80), href: text(300), parentId: z.string().nullable().optional(),
    location: z.enum(['header', 'footer-info', 'footer-services']).optional(), ...base,
  }),
}

export const SECTION_KEYS = ['hero', 'servicesIntro', 'about', 'targetClientsIntro', 'benefitsIntro', 'testimonial', 'expertise', 'casesIntro', 'cta', 'partnersIntro', 'blogIntro',
  // About page
  'aboutIntro', 'aboutStats', 'aboutPhilosophy', 'aboutWhy', 'aboutTeam', 'aboutHistory', 'aboutCta',
  // Contact page
  'contactPage']
export const SETTING_KEYS = ['general', 'branding', 'seo', 'footer', 'contact', 'terms']
export const jsonObject = z.record(z.string(), z.any())