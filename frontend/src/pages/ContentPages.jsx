import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Loader2, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { api } from '../lib/api.js'
import Container from '../components/common/Container.jsx'
import PageHero from '../components/common/PageHero.jsx'
import Button from '../components/common/Button.jsx'
import Media from '../components/common/Media.jsx'
import BlogCard from '../components/common/BlogCard.jsx'
import ServiceCard from '../components/common/ServiceCard.jsx'
import TestimonialCard from '../components/common/TestimonialCard.jsx'

function State({ query, children }) {
  if (query.isLoading) return <main id="main" className="flex min-h-[50vh] items-center justify-center"><Loader2 className="animate-spin text-accent" aria-label="Loading" /></main>
  if (query.isError) return (
    <main id="main"><Container className="section-y text-center">
      <h1 className="text-h2">Not found</h1>
      <p className="mt-3">This page doesn't exist or isn't published.</p>
      <Button as={Link} to="/" className="mt-8">Back to home</Button>
    </Container></main>
  )
  return children
}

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

export function AboutPage() {
  const q = useQuery({ queryKey: ['about'], queryFn: () => api.get('/public/home').then((r) => r.data?.about), retry: false })
  return (
    <State query={q}>
      {q.data && (
        <main id="main">
          <PageHero title="About us" />
          <Container data-reveal-group className="section-y">
          <p className="text-sm font-medium text-accent">{q.data.eyebrow}</p>
          <h2 className="mt-2 text-3xl lg:text-h2">{q.data.title}</h2>
          <div className="mt-10 max-w-3xl">
            <p className="text-sm lg:text-base">{q.data.description}</p>
            {q.data.bullets && <ul className="mt-8 space-y-3">
              {q.data.bullets.map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm">• {x}</li>
              ))}
            </ul>}
          </div>
        </Container></main>
      )}
    </State>
  )
}

export function ServicesListPage() {
  const q = useQuery({ queryKey: ['services'], queryFn: () => api.get('/public/services').then((r) => r.data?.items) })
  return (
    <State query={q}>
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
    </State>
  )
}

export function CaseStudiesListPage() {
  const q = useQuery({ queryKey: ['case-studies'], queryFn: () => api.get('/public/case-studies').then((r) => r.data?.items) })
  return (
    <State query={q}>
      <main id="main">
        <PageHero title="Client success stories" />
        <Container className="section-y">
        <div data-reveal-group className="grid gap-6 md:grid-cols-2">
          {q.data?.map((c) => <TestimonialCard key={c.id} item={c} />)}
        </div>
      </Container></main>
    </State>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const q = useQuery({ queryKey: ['service', slug], queryFn: () => api.get(`/public/services/${slug}`).then((r) => r.data), retry: false })
  return (
    <State query={q}>
      {q.data && (
        <main id="main"><Container data-reveal-group className="section-y max-w-4xl">
          <h1 className="text-3xl lg:text-h2">{q.data.title}</h1>
          <Media src={q.data.image} alt={q.data.title} className="mt-8 aspect-[16/9] w-full" />
          <p className="mt-8 whitespace-pre-line">{q.data.description}</p>
          <Button as={Link} to="/contact" className="mt-8">Talk to our expert</Button>
        </Container></main>
      )}
    </State>
  )
}

export function BlogListPage() {
  const q = useQuery({ queryKey: ['blog'], queryFn: () => api.get('/public/blog-posts').then((r) => r.data.items) })
  return (
    <State query={q}>
      <main id="main">
        <PageHero title="Latest insights" />
        <Container className="section-y">
        <div data-reveal-group className="grid gap-x-12 gap-y-10 md:grid-cols-2">{q.data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
      </Container></main>
    </State>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const q = useQuery({ queryKey: ['post', slug], queryFn: () => api.get(`/public/blog-posts/${slug}`).then((r) => r.data), retry: false })
  return (
    <State query={q}>
      {q.data && (
        <main id="main"><Container as="article" data-reveal-group className="section-y max-w-3xl">
          <p className="text-sm text-accent">{q.data.category} · {q.data.date}</p>
          <h1 className="mt-2 text-3xl lg:text-h2">{q.data.title}</h1>
          <Media src={q.data.image} alt="" className="mt-8 aspect-[16/9] w-full" />
          <div className="mt-8 whitespace-pre-line">{q.data.body || q.data.excerpt || 'This article does not have content yet.'}</div>
        </Container></main>
      )}
    </State>
  )
}

export function TermsPage() {
  const q = useQuery({ queryKey: ['terms'], queryFn: () => api.get('/public/terms').then((r) => r.data), retry: false })
  return (
    <State query={q}>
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
    </State>
  )
}