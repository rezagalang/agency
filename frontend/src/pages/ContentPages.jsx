import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { api } from '../lib/api.js'
import { useHomeContent } from '../hooks/useHomeContent.js'
import { socialIcons } from '../components/common/socialIcons.jsx'
import Container from '../components/common/Container.jsx'
import PageHero from '../components/common/PageHero.jsx'
import CurveBackdrop from '../components/common/CurveBackdrop.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/common/Button.jsx'
import Media from '../components/common/Media.jsx'
import QueryState from '../components/common/QueryState.jsx'
import BlogCard from '../components/common/BlogCard.jsx'
import ServiceCard from '../components/common/ServiceCard.jsx'

const contactFallback = {
  pageTitle: 'Kontak',
  eyebrow: 'Hubungi kami',
  title: 'Mari pilih solusi terbaik untuk bisnis Anda!',
  formTitle: 'Butuh konsultasi?',
  formDescription: 'Kirim pertanyaan Anda atau minta dihubungi kembali, dan spesialis kami akan segera menanggapi.',
  hours: 'Senin–Jumat: 09.00 – 17.00 WIB',
}
const emptyForm = { name: '', email: '', phone: '', company: '', message: '' }

export function ContactPage() {
  const [formData, setFormData] = useState(emptyForm)
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const { data: home } = useHomeContent()
  const pageQ = useQuery({ queryKey: ['contact-page'], queryFn: () => api.get('/public/contact-page').then((r) => r.data) })
  const c = { ...contactFallback, ...(pageQ.data ?? {}) }
  const f = home?.footer
  // Telepon, email, alamat, dan ikon sosial diambil dari admin → Footer & contact / Social links.
  const info = [
    f?.phone && { key: 'phone', label: 'Telepon kami', big: true, node: <a href={`tel:${f.phone}`} className="hover:text-accent">{f.phone}</a> },
    f?.email && { key: 'email', label: 'Email', node: <a href={`mailto:${f.email}`} className="hover:text-accent">{f.email}</a> },
    f?.address && { key: 'address', label: 'Lokasi', node: <span className="whitespace-pre-line">{f.address}</span> },
    c.hours && { key: 'hours', label: 'Jam operasional', node: <span className="whitespace-pre-line">{c.hours}</span> },
  ].filter(Boolean)
  const social = (f?.social ?? []).filter((s) => s?.platform)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await api.post('/public/contact', { ...formData, consent: true })
      setStatus('success')
      setFormData(emptyForm)
      setConsent(false)
      setTimeout(() => setStatus(null), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  const input = 'mt-2 block h-11 w-full rounded border border-line bg-white px-3 text-sm text-heading focus:border-accent focus:outline-none'
  const label = 'block text-xs text-heading'
  return (
    <main id="main">
      <PageHero title={c.pageTitle} />
      <Container className="section-y">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            {c.eyebrow && <p data-reveal className="text-sm text-accent">{c.eyebrow}</p>}
            {c.title && <h2 data-reveal data-reveal-delay="0.05" className="mt-5 max-w-xl text-3xl text-heading lg:text-h2">{c.title}</h2>}
            {info.length > 0 && (
              <ul data-reveal-group className="mt-10 space-y-6">
                {info.map(({ key, label: l, big, node }) => (
                  <li key={key} className="border-l border-accent/30 pl-4">
                    <p className="text-sm text-accent">{l}</p>
                    <p className={`mt-1 ${big ? 'text-xl text-heading' : 'text-sm'}`}>{node}</p>
                  </li>
                ))}
              </ul>
            )}
            {social.length > 0 && (
              <ul className="mt-10 flex gap-3">
                {social.map((s) => {
                  const Ico = socialIcons[s.platform.toLowerCase()]
                  return (
                    <li key={s.platform}>
                      <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition-colors duration-200 hover:bg-accent-dark">
                        {Ico ? <Ico size={16} aria-hidden="true" /> : s.platform.slice(0, 1)}
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <form data-reveal onSubmit={handleSubmit} className="bg-[#f0f3f8] p-6 sm:p-10 lg:p-12">
            {c.formTitle && <h2 className="text-2xl text-heading">{c.formTitle}</h2>}
            {c.formDescription && <p className="mt-4 text-sm">{c.formDescription}</p>}
            <div className="mt-8 space-y-5">
              <div>
                <label htmlFor="name" className={label}>Nama lengkap</label>
                <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required maxLength={200} className={input} />
              </div>
              <div>
                <label htmlFor="email" className={label}>Alamat email</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required maxLength={200} className={input} />
              </div>
              <div>
                <label htmlFor="phone" className={label}>Nomor telepon</label>
                <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} maxLength={50} className={input} />
              </div>
              <div>
                <label htmlFor="company" className={label}>Perusahaan / nama bisnis</label>
                <input id="company" type="text" name="company" value={formData.company} onChange={handleChange} maxLength={200} className={input} />
              </div>
              <div>
                <label htmlFor="message" className={label}>Pesan Anda</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} maxLength={5000} className={`${input} h-auto py-2`} />
              </div>
              <div className="flex items-start gap-2 text-xs">
                <input id="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]" />
                <label htmlFor="consent">Saya menyetujui <Link to="/terms" className="text-accent hover:underline">kebijakan privasi dan syarat layanan</Link>.</label>
              </div>
            </div>

            {status === 'success' && <p className="mt-5 rounded bg-green-50 p-3 text-sm text-green-700">Pesan berhasil terkirim!</p>}
            {status === 'error' && <p className="mt-5 rounded bg-red-50 p-3 text-sm text-red-700">Gagal mengirim pesan. Silakan coba lagi.</p>}

            <Button type="submit" disabled={status === 'loading'} className="mt-6 w-full">
              {status === 'loading' ? 'Mengirim...' : 'Kirim pesan'}
            </Button>
          </form>
        </div>
      </Container>
    </main>
  )
}

export function ServicesListPage() {
  const q = useQuery({ queryKey: ['services'], queryFn: () => api.get('/public/services').then((r) => r.data?.items) })
  return (
    <QueryState query={q}>
      <main id="main">
        <PageHero title="Layanan kami" />
        <Container className="section-y">
        <div data-reveal-group className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {q.data?.map((s) => (
            <Link key={s.id} to={`/services/${s.slug}`} className="block group">
              <article className="flex h-full flex-col rounded-lg border border-gray-200 p-6 transition-[border-color,box-shadow,translate] duration-300 hover:border-accent hover:shadow-lg motion-safe:group-hover:-translate-y-1">
                {s.image && (
                  <div className="mb-4 overflow-hidden rounded">
                    <Media src={s.image} alt="" className="aspect-video w-full rounded bg-gray-100 transition-transform duration-700 ease-out group-hover:scale-105" />
                  </div>
                )}
                <h2 className="text-lg font-medium transition-colors duration-200 group-hover:text-accent">{s.title}</h2>
                <p className="mt-2 flex-grow text-sm text-gray-600">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Selengkapnya <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
              </article>
            </Link>
          ))}
        </div>
      </Container></main>
    </QueryState>
  )
}

function CaseStudiesView({ activeSlug = null }) {
  const q = useQuery({ queryKey: ['cases'], queryFn: () => api.get('/public/cases').then((r) => r.data) })
  const categories = (q.data?.categories ?? []).filter((c) => c.count > 0)
  const activeCat = activeSlug ? (q.data?.categories ?? []).find((c) => c.slug === activeSlug) : null
  const items = (q.data?.items ?? []).filter((c) => !activeSlug || c.categories.some((x) => x.slug === activeSlug))
  if (q.data && activeSlug && !activeCat) return <NotFoundPage />
  return (
    <QueryState query={q}>
      <main id="main">
        <section className="relative isolate overflow-hidden bg-navy-deep">
          <CurveBackdrop />
          <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-12 lg:py-16">
            <h1 data-reveal className="text-4xl font-medium text-white lg:text-5xl">Studi kasus</h1>
            {activeSlug && (
              <Link to="/case-studies" className="border-b border-white/70 pb-0.5 text-white transition-colors duration-200 hover:border-white hover:text-white/80">
                Lihat semua studi kasus
              </Link>
            )}
          </Container>
        </section>
        {categories.length > 0 && (
          <div className="bg-soft">
            <Container>
              <ul aria-label="Filter berdasarkan kategori" className="flex flex-wrap gap-x-10 gap-y-1 py-4 text-sm">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={activeSlug === c.slug ? '/case-studies' : `/case-studies/category/${c.slug}`}
                      aria-current={activeSlug === c.slug ? 'page' : undefined}
                      className={`inline-block py-1 transition-colors duration-200 hover:text-accent ${activeSlug === c.slug ? 'text-accent' : 'text-heading'}`}
                    >
                      {c.name} <span className="text-body/70">({c.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        )}
        <Container className="section-y">
          {items.length === 0 ? (
            <p>Belum ada studi kasus.</p>
          ) : (
            <div data-reveal-group className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => (
                <Link key={c.id} to={`/case-studies/${c.slug}`} className="group block">
                  <article className="flex h-full flex-col">
                    <div className="overflow-hidden rounded">
                      <Media src={c.image} alt="" className="aspect-video w-full rounded bg-gray-100 transition-transform duration-700 ease-out group-hover:scale-105" />
                    </div>
                    <h2 className="mt-6 text-2xl leading-snug text-heading transition-colors duration-200 group-hover:text-accent">{c.title}</h2>
                    <p className="mt-3 flex-grow text-sm">{c.description}</p>
                    {c.categories.length > 0 && (
                      <p className="mt-4"><span className="inline-block bg-accent/10 px-2 py-0.5 text-xs text-accent">{c.categories.map((x) => x.name).join(', ')}</span></p>
                    )}
                  </article>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </main>
    </QueryState>
  )
}

export function CaseStudiesListPage() {
  return <CaseStudiesView />
}

export function CaseCategoryPage() {
  const { slug } = useParams()
  return <CaseStudiesView key={slug} activeSlug={slug} />
}

const paragraphs = (text) => String(text ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

function CaseBlocks({ title, intro, items }) {
  if (!intro && !items.length) return null
  return (
    <section>
      <h2 className="text-h2">{title}</h2>
      <div className="mt-4 space-y-4">{paragraphs(intro).map((p, i) => <p key={i}>{p}</p>)}</div>
      {items.length > 0 && (
        <div className="mt-8 space-y-8">
          {items.map((it, i) => (
            <div key={`${it.heading}-${i}`}>
              <h3 className="text-h3">{it.heading}</h3>
              <div className="mt-2 space-y-3 text-sm lg:text-base">{paragraphs(it.body).map((p, j) => <p key={j}>{p}</p>)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export function CaseDetailPage() {
  const { slug } = useParams()
  const q = useQuery({ queryKey: ['case', slug], queryFn: () => api.get(`/public/cases/${slug}`).then((r) => r.data), retry: false })
  const c = q.data
  const hasProfile = c && (c.clientAbout || c.industry || c.location || c.website)
  const siteHref = c?.website ? (/^https?:\/\//i.test(c.website) ? c.website : `https://${c.website}`) : null
  return (
    <QueryState query={q}>
      {c && (
        <main id="main">
          <PageHero title={c.title} />
          <Container className="section-y">
            <div className="max-w-3xl space-y-16">
              {c.image && <Media src={c.image} alt={c.title} className="aspect-[16/9] w-full rounded" />}
              <CaseBlocks title="Tantangan" intro={c.challengesIntro} items={c.challenges} />
              <CaseBlocks title="Pendekatan kami" intro={c.approachIntro} items={c.approach} />
              {c.results && (
                <section>
                  <h2 className="text-h2">Hasilnya</h2>
                  <div className="mt-4 space-y-4">{paragraphs(c.results).map((p, i) => <p key={i}>{p}</p>)}</div>
                </section>
              )}
              {hasProfile && (
                <section className="border-t border-line pt-10 text-sm">
                  {c.clientAbout && <p>{c.clientAbout}</p>}
                  <dl className="mt-4 space-y-1">
                    {c.industry && <div className="flex gap-2"><dt className="font-medium text-heading">Industri:</dt><dd>{c.industry}</dd></div>}
                    {c.location && <div className="flex gap-2"><dt className="font-medium text-heading">Lokasi:</dt><dd>{c.location}</dd></div>}
                    {siteHref && <div><a href={siteHref} target="_blank" rel="noreferrer" className="text-accent hover:underline">{c.website}</a></div>}
                  </dl>
                </section>
              )}
            </div>
          </Container>
        </main>
      )}
    </QueryState>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const q = useQuery({ queryKey: ['service', slug], queryFn: () => api.get(`/public/services/${slug}`).then((r) => r.data), retry: false })
  return (
    <QueryState query={q}>
      {q.data && (
        <main id="main"><Container data-reveal-group className="section-y max-w-4xl">
          <h1 className="text-3xl lg:text-h2">{q.data.title}</h1>
          <Media src={q.data.image} alt={q.data.title} className="mt-8 aspect-[16/9] w-full" />
          <p className="mt-8 whitespace-pre-line">{q.data.description}</p>
          <Button as={Link} to="/contact" className="mt-8">Bicara dengan ahli kami</Button>
        </Container></main>
      )}
    </QueryState>
  )
}

export function BlogListPage() {
  const q = useQuery({ queryKey: ['blog'], queryFn: () => api.get('/public/blog-posts').then((r) => r.data.items) })
  return (
    <QueryState query={q}>
      <main id="main">
        <PageHero title="Wawasan terbaru" />
        <Container className="section-y">
        <div data-reveal-group className="grid gap-x-12 gap-y-10 md:grid-cols-2">{q.data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
      </Container></main>
    </QueryState>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const q = useQuery({ queryKey: ['post', slug], queryFn: () => api.get(`/public/blog-posts/${slug}`).then((r) => r.data), retry: false })
  return (
    <QueryState query={q}>
      {q.data && (
        <main id="main"><Container as="article" data-reveal-group className="section-y max-w-3xl">
          <p className="text-sm text-accent">{q.data.category} · {q.data.date}</p>
          <h1 className="mt-2 text-3xl lg:text-h2">{q.data.title}</h1>
          <Media src={q.data.image} alt="" className="mt-8 aspect-[16/9] w-full" />
          <div className="mt-8 whitespace-pre-line">{q.data.body || q.data.excerpt || 'Artikel ini belum memiliki isi.'}</div>
        </Container></main>
      )}
    </QueryState>
  )
}

export function TermsPage() {
  const q = useQuery({ queryKey: ['terms'], queryFn: () => api.get('/public/terms').then((r) => r.data), retry: false })
  return (
    <QueryState query={q}>
      {q.data && (
        <main id="main">
          <PageHero title={q.data.title || 'Syarat & ketentuan'} />
          <Container className="section-y">
            <div className="max-w-2xl space-y-14">
              {(q.data.sections ?? []).map((sec, i) => (
                <section key={`${sec.heading}-${i}`}>
                  <h2 className="text-2xl text-heading">{sec.heading}</h2>
                  <div className="mt-4 space-y-4 text-sm">
                    {String(sec.body ?? '').split(/\n\s*\n/).filter((p) => p.trim()).map((p, j) => <p key={j} className="break-words">{p.trim()}</p>)}
                  </div>
                </section>
              ))}
            </div>
          </Container>
        </main>
      )}
    </QueryState>
  )
}