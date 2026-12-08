import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { ArrowRight, Search } from 'lucide-react'
import { api } from '../lib/api.js'
import Container from '../components/common/Container.jsx'
import CurveBackdrop from '../components/common/CurveBackdrop.jsx'
import Media from '../components/common/Media.jsx'
import QueryState from '../components/common/QueryState.jsx'

// Halaman hasil pencarian: /search?q=kata&page=2
export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1)
  const [term, setTerm] = useState(q)
  useEffect(() => setTerm(q), [q])

  const query = useQuery({
    queryKey: ['search', q, page],
    queryFn: () => api.get('/public/search', { params: { q, page } }).then((r) => r.data),
    enabled: q.length > 0,
    placeholderData: keepPreviousData,
  })

  const submit = (e) => {
    e.preventDefault()
    const next = term.trim()
    if (next) setParams({ q: next })
  }
  const goto = (n) => {
    setParams({ q, page: String(n) })
    window.scrollTo({ top: 0 })
  }

  const data = query.data
  const pages = data?.pages ?? 0

  const results = !q ? (
    <p className="text-center">Masukkan kata kunci untuk mencari layanan, studi kasus, dan artikel kami.</p>
  ) : (
    <QueryState query={query}>
      {data && data.items.length === 0 ? (
        <p className="text-center">Tidak ada hasil untuk “{q}”. Coba kata kunci lain.</p>
      ) : (
        <>
          <ul className="divide-y divide-line border-b border-line">
            {(data?.items ?? []).map((it) => (
              <li key={`${it.type}-${it.url}`}>
                <article className="flex items-start justify-between gap-6 py-8">
                  <div className="min-w-0">
                    <h2 className="text-lg text-heading">
                      <Link to={it.url} className="transition-colors duration-200 hover:text-accent">{it.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm">
                      {it.excerpt}{' '}
                      <Link to={it.url} className="text-accent hover:underline">Selengkapnya…</Link>
                    </p>
                  </div>
                  {it.image && <Media src={it.image} alt="" className="hidden h-[86px] w-[86px] shrink-0 rounded sm:block" />}
                </article>
              </li>
            ))}
          </ul>
          {pages > 1 && (
            <nav aria-label="Halaman hasil pencarian" className="mt-10 flex items-center justify-center gap-5 text-sm">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => goto(n)}
                  aria-current={n === data.page ? 'page' : undefined}
                  className={n === data.page ? 'text-body/60' : 'text-heading transition-colors duration-200 hover:text-accent'}
                >
                  {n}
                </button>
              ))}
              {data.page < pages && (
                <button type="button" onClick={() => goto(data.page + 1)} className="inline-flex items-center gap-1 text-heading transition-colors duration-200 hover:text-accent">
                  Halaman berikutnya <ArrowRight size={14} aria-hidden="true" />
                </button>
              )}
            </nav>
          )}
        </>
      )}
    </QueryState>
  )

  return (
    <main id="main">
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <CurveBackdrop />
        <Container className="py-12 text-center lg:py-16">
          <h1 data-reveal className="text-2xl font-medium text-white lg:text-3xl">
            {q ? <>Hasil pencarian untuk: “{q}”</> : 'Cari'}
          </h1>
          <form role="search" onSubmit={submit} className="relative mx-auto mt-8 max-w-3xl">
            <label htmlFor="search-page-input" className="sr-only">Cari</label>
            <input
              id="search-page-input"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Cari..."
              className="h-12 w-full rounded bg-white px-4 pr-14 text-sm text-heading"
            />
            <button type="submit" aria-label="Cari" className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded bg-accent text-white transition-colors duration-200 hover:bg-accent-dark">
              <Search size={16} />
            </button>
          </form>
        </Container>
      </section>
      <Container className="section-y">
        <div className="mx-auto max-w-3xl">{results}</div>
      </Container>
    </main>
  )
}