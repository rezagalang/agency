import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { api } from '../lib/api.js'
import Container from '../components/common/Container.jsx'
import PageHero from '../components/common/PageHero.jsx'
import CurveBackdrop from '../components/common/CurveBackdrop.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/common/Button.jsx'
import Media from '../components/common/Media.jsx'
import QueryState from '../components/common/QueryState.jsx'
import BlogCard from '../components/common/BlogCard.jsx'
import ServiceCard from '../components/common/ServiceCard.jsx'

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await api.post('/public/contact', formData)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(null), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  return (
    <main id="main">
      <PageHero title="Get in touch" />
      <Container className="section-y max-w-2xl">
      <p data-reveal data-reveal-delay="0.1" className="mt-3 text-gray-600">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

      <form data-reveal-group onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="mt-2 w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </div>

        {status === 'success' && <p className="rounded bg-green-50 p-3 text-sm text-green-700">Message sent successfully!</p>}
        {status === 'error' && <p className="rounded bg-red-50 p-3 text-sm text-red-700">Failed to send message. Please try again.</p>}

        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending...' : 'Send message'}
        </Button>
      </form>
    </Container></main>
  )
}

export function ServicesListPage() {
  const q = useQuery({ queryKey: ['services'], queryFn: () => api.get('/public/services').then((r) => r.data?.items) })
  return (
    <QueryState query={q}>
      <main id="main">
        <PageHero title="Our services" />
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
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Learn more <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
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
            <h1 data-reveal className="text-4xl font-medium text-white lg:text-5xl">Case studies</h1>
            {activeSlug && (
              <Link to="/case-studies" className="border-b border-white/70 pb-0.5 text-white transition-colors duration-200 hover:border-white hover:text-white/80">
                View all case studies
              </Link>
            )}
          </Container>
        </section>
        {categories.length > 0 && (
          <div className="bg-soft">
            <Container>
              <ul aria-label="Filter by category" className="flex flex-wrap gap-x-10 gap-y-1 py-4 text-sm">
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
            <p>No case studies yet.</p>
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
              <CaseBlocks title="Challenges" intro={c.challengesIntro} items={c.challenges} />
              <CaseBlocks title="Our approach" intro={c.approachIntro} items={c.approach} />
              {c.results && (
                <section>
                  <h2 className="text-h2">The results</h2>
                  <div className="mt-4 space-y-4">{paragraphs(c.results).map((p, i) => <p key={i}>{p}</p>)}</div>
                </section>
              )}
              {hasProfile && (
                <section className="border-t border-line pt-10 text-sm">
                  {c.clientAbout && <p>{c.clientAbout}</p>}
                  <dl className="mt-4 space-y-1">
                    {c.industry && <div className="flex gap-2"><dt className="font-medium text-heading">Industry:</dt><dd>{c.industry}</dd></div>}
                    {c.location && <div className="flex gap-2"><dt className="font-medium text-heading">Location:</dt><dd>{c.location}</dd></div>}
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
          <Button as={Link} to="/contact" className="mt-8">Talk to our expert</Button>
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
        <PageHero title="Latest insights" />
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
          <div className="mt-8 whitespace-pre-line">{q.data.body || q.data.excerpt || 'This article does not have content yet.'}</div>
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
          <PageHero title={q.data.title || 'Terms & conditions'} />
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