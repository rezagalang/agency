import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AboutPage from './AboutPage.jsx'
// Same defaults the backend serves (seed data + fallback) — GET /api/public/about.
import { aboutDefaults as d, aboutTeamMembers, aboutMilestones } from '../../../backend/src/config/aboutDefaults.js'

vi.mock('../lib/api.js', () => ({
  api: { get: vi.fn() },
  assetUrl: (p) => p ?? '',
}))

import { api } from '../lib/api.js'

const fixture = (over = {}) => ({
  intro: d.aboutIntro,
  stats: d.aboutStats,
  philosophy: d.aboutPhilosophy,
  why: d.aboutWhy,
  team: { ...d.aboutTeam, items: aboutTeamMembers.map((m, i) => ({ id: `t${i}`, ...m })) },
  history: { ...d.aboutHistory, items: aboutMilestones.map((m, i) => ({ id: `m${i}`, ...m })) },
  cta: d.aboutCta,
  ...over,
})

const renderAbout = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <AboutPage />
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

describe('AboutPage', () => {
  it('renders every section from the API payload without warnings', async () => {
    api.get.mockResolvedValue({ data: fixture() })
    renderAbout()

    expect(await screen.findByRole('heading', { level: 1, name: d.aboutIntro.pageTitle })).toBeInTheDocument()
    for (const title of [d.aboutIntro.title, d.aboutPhilosophy.title, d.aboutWhy.title, d.aboutTeam.title, d.aboutHistory.title, d.aboutCta.title]) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument()
    }
    expect(api.get).toHaveBeenCalledWith('/public/about')

    // Stats, numbered principles, reasons, team and timeline.
    for (const s of d.aboutStats.items) expect(screen.getAllByText(s.value).length).toBeGreaterThan(0)
    for (const p of d.aboutPhilosophy.items) expect(screen.getByRole('heading', { level: 3, name: p.heading })).toBeInTheDocument()
    for (const b of d.aboutWhy.bullets) expect(screen.getByText(b)).toBeInTheDocument()
    for (const m of aboutTeamMembers) expect(screen.getByRole('heading', { level: 3, name: m.name })).toBeInTheDocument()
    for (const m of aboutMilestones) {
      expect(screen.getByText(m.year)).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 3, name: m.title })).toBeInTheDocument()
    }

    // Links come from the CMS.
    expect(screen.getByRole('link', { name: d.aboutIntro.link.label })).toHaveAttribute('href', d.aboutIntro.link.href)
    expect(screen.getByRole('link', { name: d.aboutWhy.button.label })).toHaveAttribute('href', d.aboutWhy.button.href)
    expect(screen.getByRole('link', { name: d.aboutCta.primaryCta.label })).toHaveAttribute('href', d.aboutCta.primaryCta.href)
    expect(screen.getByRole('link', { name: d.aboutCta.secondaryCta.label })).toHaveAttribute('href', d.aboutCta.secondaryCta.href)

    expect(consoleErrors).toEqual([])
  })

  it('splits multi-paragraph text on blank lines', async () => {
    api.get.mockResolvedValue({ data: fixture() })
    renderAbout()
    await screen.findByRole('heading', { level: 1 })
    const [first, second] = d.aboutIntro.description.split('\n\n')
    expect(screen.getByText(first)).toBeInTheDocument()
    expect(screen.getByText(second)).toBeInTheDocument()
  })

  it('hides the team and history sections when they have no items', async () => {
    api.get.mockResolvedValue({ data: fixture({ team: { ...d.aboutTeam, items: [] }, history: { ...d.aboutHistory, items: [] } }) })
    renderAbout()
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: d.aboutTeam.title })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: d.aboutHistory.title })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: d.aboutPhilosophy.title })).toBeInTheDocument()
  })

  it('skips blocks that are unpublished (null) but keeps the page banner', async () => {
    api.get.mockResolvedValue({ data: fixture({ intro: null, why: null, cta: null }) })
    renderAbout()
    expect(await screen.findByRole('heading', { level: 1, name: 'Tentang perusahaan kami' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: d.aboutIntro.title })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: d.aboutWhy.title })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: d.aboutCta.title })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: d.aboutPhilosophy.title })).toBeInTheDocument()
    expect(consoleErrors).toEqual([])
  })

  it('shows the loading state while the request is pending', () => {
    api.get.mockReturnValue(new Promise(() => {}))
    renderAbout()
    expect(screen.getByLabelText('Memuat')).toBeInTheDocument()
  })

  it('shows the not-found state when the API fails', async () => {
    api.get.mockRejectedValue(new Error('network down'))
    renderAbout()
    expect(await screen.findByText('Tidak ditemukan')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Kembali ke beranda' })).toBeInTheDocument()
  })
})
