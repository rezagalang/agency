import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import Media from '../common/Media.jsx'
import { assetUrl } from '../../lib/api.js'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import { useFloat } from '../../hooks/useFloat.js'

const INTERVAL = 6000 // jeda antar slide (ms)
const SWIPE_MIN = 40 // jarak geser minimal (px) agar dianggap swipe

// Daftar slide dari API (hero.slides). Data lama tanpa `slides` jatuh ke satu gambar `image`.
function getSlides(data) {
  const list = Array.isArray(data.slides) ? data.slides.filter((s) => s?.image) : []
  if (list.length) return list
  return data.image ? [{ id: 'default', image: data.image, alt: '' }] : []
}

export default function HeroSection({ data }) {
  const root = useRef(null)
  const orb = useRef(null)
  const touchX = useRef(null)
  const slides = getSlides(data)
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced] = useState(() => prefersReducedMotion())
  useFloat(orb, { x: -12, y: 16, duration: 8 })

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count])

  // Jika jumlah slide berkurang (mis. data di-refetch), pastikan indeks tetap valid.
  useEffect(() => { if (index >= count) setIndex(0) }, [count, index])

  // Auto-slide: berhenti saat hover/fokus/sentuh, dan mati total jika pengguna memilih "reduce motion".
  // Bergantung pada `index` supaya navigasi manual juga mengulang hitungan waktu.
  useEffect(() => {
    if (count < 2 || paused || reduced) return undefined
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL)
    return () => clearTimeout(t)
  }, [index, count, paused, reduced])

  // Animasi masuk: eyebrow -> judul -> deskripsi -> tombol (sedikit terlambat), foto fade + scale ringan.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'opacity,visibility,transform' } })
      tl.from('[data-hero="eyebrow"]', { autoAlpha: 0, y: 18, duration: 0.7 })
        .from('[data-hero="title"]', { autoAlpha: 0, y: 30, duration: 0.9 }, '-=0.45')
        .from('[data-hero="text"]', { autoAlpha: 0, y: 20, duration: 0.8 }, '-=0.55')
        .from('[data-hero="cta"]', { autoAlpha: 0, y: 18, duration: 0.7 }, '-=0.4')
      gsap.from('[data-hero="media"]', { autoAlpha: 0, scale: 1.06, duration: 1.4, ease: 'power2.out', clearProps: 'opacity,visibility,transform' })
    }, root)
    return () => ctx.revert()
  }, [])

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; setPaused(true) }
  const onTouchEnd = (e) => {
    const start = touchX.current
    touchX.current = null
    setPaused(false)
    if (start == null || count < 2) return
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx) >= SWIPE_MIN) go(index + (dx < 0 ? 1 : -1))
  }
  const onKeyDown = (e) => {
    if (count < 2) return
    if (e.key === 'ArrowLeft') go(index - 1)
    if (e.key === 'ArrowRight') go(index + 1)
  }

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-navy-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container className="relative z-10 py-12 lg:py-36">
        <div className="max-w-xl text-white lg:max-w-[64%]">
          <p data-hero="eyebrow" className="mb-5 text-sm text-white/85">{data.eyebrow}</p>
          <h1 data-hero="title" className="text-4xl font-medium !text-white sm:text-5xl lg:text-display">{data.title}</h1>
          <p data-hero="text" className="mt-6 max-w-md text-sm text-white/80 lg:text-base">{data.description}</p>
          <div data-hero="cta" className="mt-8 flex flex-wrap gap-3">
            {data.primaryCta?.href && <Button as={Link} to={data.primaryCta.href}>{data.primaryCta.label}</Button>}
            {data.secondaryCta?.href && <Button as={Link} to={data.secondaryCta.href} variant="outline">{data.secondaryCta.label}</Button>}
          </div>
        </div>
      </Container>
      {/* Mobile: foto di bawah teks. Desktop: foto penuh di sisi kanan. */}
      <div
        data-hero="media"
        role="group"
        aria-roledescription="carousel"
        aria-label="Galeri gambar utama"
        tabIndex={count > 1 ? 0 : undefined}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[62%]"
      >
        {count === 0 ? (
          <Media src={null} alt="" className="aspect-[16/10] w-full lg:aspect-auto lg:h-full" />
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full" aria-live={paused || count < 2 ? 'polite' : 'off'}>
            {slides.map((s, i) => (
              <div
                key={s.id ?? i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${count}`}
                aria-hidden={i !== index}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              >
                {/* Hanya gambar pertama dimuat langsung; sisanya lazy agar halaman tetap ringan. */}
                <img
                  src={assetUrl(s.image)}
                  alt={s.alt || ''}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-navy-deep via-navy-deep/50 to-transparent lg:block" aria-hidden="true" />
      </div>

      {count > 1 && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-3 lg:bottom-8 lg:right-8">
          <button type="button" aria-label="Gambar sebelumnya" onClick={() => go(index - 1)}
            className="flex h-9 w-9 items-center justify-center bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button key={s.id ?? i} type="button" aria-label={`Tampilkan gambar ${i + 1}`} aria-current={i === index} onClick={() => go(i)}
                className="flex h-6 w-4 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? 'w-5 bg-white' : 'w-2 bg-white/50'}`} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Gambar berikutnya" onClick={() => go(index + 1)}
            className="flex h-9 w-9 items-center justify-center bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
      <div ref={orb} className="pointer-events-none absolute -right-40 -top-40 z-[5] hidden h-[700px] w-[700px] rounded-full bg-navy/40 lg:block" aria-hidden="true" />
    </section>
  )
}