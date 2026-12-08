import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import HomePage from './HomePage.jsx'
// Real seed data — the same structure the backend serves (minus DB ids).
import { homeContent as h } from '../../../backend/prisma/seedData.js'

vi.mock('../lib/api.js', () => ({
  api: { get: vi.fn(), post: vi.fn() },
  assetUrl: (p) => p ?? '',
}))

import { api } from '../lib/api.js'

const strip = ({ items, testimonial, stats, ...rest }) => rest

// Shape produced by GET /api/public/home (see backend/src/routes/public.js).
const homeFixture = {
  nav: [{ id: 'n1', label: 'Beranda', href: '/', children: [] }],
  hero: h.hero,
  trust: h.trust.map((t, i) => ({ id: `t${i}`, ...t })),
  services: { ...strip(h.services), items: h.services.items },
  about: h.about,
  targetClients: { ...strip(h.targetClients), items: h.targetClients.items },
  benefits: { ...strip(h.benefits), items: h.benefits.items, testimonial: h.benefits.testimonial },
  expertise: { ...strip(h.expertise), stats: h.expertise.stats },
  caseStudies: { ...strip(h.caseStudies), items: h.caseStudies.items },
  cta: h.cta,
  partners: { ...strip(h.partners), items: h.partners.items },
  blog: { ...strip(h.blog), items: h.blog.items },
  footer: { ...h.footer, social: h.footer.social.map((p) => ({ platform: p, url: 'https://example.com' })) },
  general: { siteName: 'Business', ctaLabel: 'Jadwalkan konsultasi', ctaHref: '/contact' },
  branding: {},
  seo: { title: 'Business — Panduan keuangan', description: 'Test description' },
}

const renderHome = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

let consoleErrors
beforeEach(() => {
  vi.clearAllMocks()
  consoleErrors = []
  vi.spyOn(console, 'error').mockImplementation((...args) => { consoleErrors.push(args.join(' ')) })
})
afterEach(() => vi.restoreAllMocks())

describe('HomePage', () => {
  it('renders all homepage sections from API data without warnings', async () => {
    api.get.mockResolvedValue({ data: homeFixture })
    renderHome()

    // Hero + one marker per section, all driven by the API payload.
    expect(await screen.findByRole('heading', { level: 1, name: h.hero.title })).toBeInTheDocument()
    expect(screen.getByText(h.trust[0].text)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.services.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.about.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.targetClients.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.benefits.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.expertise.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.caseStudies.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.cta.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.partners.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.blog.title })).toBeInTheDocument()

    // Cards from DB-backed lists.
    for (const s of h.services.items) expect(screen.getAllByText(s.title).length).toBeGreaterThan(0)
    for (const b of h.benefits.items) expect(screen.getByText(b.title)).toBeInTheDocument()
    // Partner logos render as <img alt> when a logo is set, otherwise as text.
    // The marquee duplicates each logo, so count matches instead of single queries.
    for (const p of h.partners.items) {
      const matches = screen.queryAllByText(p.name).length + screen.queryAllByAltText(p.name).length
      expect(matches, `partner ${p.name} rendered`).toBeGreaterThan(0)
    }
    for (const post of h.blog.items) expect(screen.getByText(post.title)).toBeInTheDocument()

    // SEO title applied from settings.
    expect(document.title).toBe(homeFixture.seo.title)

    // No React warnings (missing keys, invalid props, …) and no console errors.
    expect(consoleErrors).toEqual([])
  })

  it('renders CTA buttons when the section defines them', async () => {
    api.get.mockResolvedValue({ data: homeFixture })
    renderHome()
    // Hero and the CTA banner share the same seeded labels.
    expect((await screen.findAllByRole('link', { name: h.hero.primaryCta.label })).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: h.hero.secondaryCta.label }).length).toBeGreaterThan(0)
  })

  it('still renders when optional nested CTA structures are missing (regression)', async () => {
    const stripped = {
      ...homeFixture,
      hero: { ...homeFixture.hero },
      cta: { ...homeFixture.cta },
      blog: { ...homeFixture.blog },
    }
    delete stripped.hero.primaryCta
    delete stripped.hero.secondaryCta
    delete stripped.cta.primaryCta
    delete stripped.blog.link
    api.get.mockResolvedValue({ data: stripped })
    renderHome()

    expect(await screen.findByRole('heading', { level: 1, name: h.hero.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.cta.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: h.blog.title })).toBeInTheDocument()
    expect(consoleErrors).toEqual([])
  })

  it('shows the loading state while the request is pending', () => {
    api.get.mockReturnValue(new Promise(() => {}))
    renderHome()
    expect(screen.getByLabelText('Memuat')).toBeInTheDocument()
  })

  it('shows the error state with a retry button when the API fails', async () => {
    api.get.mockRejectedValue(new Error('network down'))
    renderHome()
    expect(await screen.findByText('Halaman ini tidak dapat dimuat')).toBeInTheDocument()
    const retry = screen.getByRole('button', { name: 'Coba lagi' })
    api.get.mockResolvedValue({ data: homeFixture })
    retry.click()
    expect(await screen.findByRole('heading', { level: 1, name: h.hero.title })).toBeInTheDocument()
    await waitFor(() => expect(api.get).toHaveBeenCalledTimes(2))
  })
})
