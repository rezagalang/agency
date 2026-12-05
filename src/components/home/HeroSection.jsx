import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import Media from '../common/Media.jsx'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import { useFloat } from '../../hooks/useFloat.js'

export default function HeroSection({ data }) {
  const root = useRef(null)
  const orb = useRef(null)
  useFloat(orb, { x: -12, y: 16, duration: 8 })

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

  return (
    <section ref={root} className="relative overflow-hidden bg-navy-deep">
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
      <div data-hero="media" className="relative mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[62%]">
        <Media src={data.image} alt="" className="aspect-[16/10] w-full lg:aspect-auto lg:h-full" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-navy-deep via-navy-deep/50 to-transparent lg:block" aria-hidden="true" />
      </div>
      <div ref={orb} className="pointer-events-none absolute -right-40 -top-40 z-[5] hidden h-[700px] w-[700px] rounded-full bg-navy/40 lg:block" aria-hidden="true" />
    </section>
  )
}
