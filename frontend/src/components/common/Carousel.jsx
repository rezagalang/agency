import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { prefersReducedMotion } from '../../lib/motion.js'

// Scroll-snap carousel: 1 kartu di mobile, 2 di tablet, 3 di desktop.
export default function Carousel({ label, children }) {
  const ref = useRef(null)
  const [p, setP] = useState({ start: 0, size: 1 })

  const update = useCallback(() => {
    const el = ref.current
    if (!el || !el.scrollWidth) return
    const size = el.clientWidth / el.scrollWidth
    const max = el.scrollWidth - el.clientWidth
    setP({ size, start: max > 0 ? (el.scrollLeft / max) * (1 - size) : 0 })
  }, [])

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update)
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [update])

  const scroll = (dir) => {
    const el = ref.current
    el?.scrollBy({ left: dir * (el.firstElementChild?.getBoundingClientRect().width ?? 300), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  // Panah kiri/kanan butuh ruang di luar kontainer; muncul hanya mulai 1400px
  // (di 1280px kontainer menyentuh tepi layar dan tombolnya menyebabkan scroll horizontal).
  const side = 'absolute top-[40%] hidden h-10 w-10 -translate-y-1/2 items-center justify-center text-body transition-colors hover:text-accent min-[1400px]:flex'
  const small = 'flex h-8 w-8 items-center justify-center text-body transition-colors hover:text-accent min-[1400px]:hidden'
  const scrollable = p.size < 0.999

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <button className={`${side} -left-12`} aria-label="Sebelumnya" onClick={() => scroll(-1)}><ChevronLeft /></button>
      <div ref={ref} onScroll={update} data-reveal-group className="-mb-6 -mt-2 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-8 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
      <button className={`${side} -right-12`} aria-label="Berikutnya" onClick={() => scroll(1)}><ChevronRight /></button>
      {scrollable && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button className={small} aria-label="Sebelumnya" onClick={() => scroll(-1)}><ChevronLeft size={18} /></button>
          <div className="relative h-0.5 w-28 bg-line" aria-hidden="true">
            <div className="absolute top-0 h-full bg-navy transition-[left] duration-150" style={{ width: `${p.size * 100}%`, left: `${p.start * 100}%` }} />
          </div>
          <button className={small} aria-label="Berikutnya" onClick={() => scroll(1)}><ChevronRight size={18} /></button>
        </div>
      )}
    </div>
  )
}

export const slide = 'snap-start shrink-0 basis-full md:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]'
// 2 kartu di mobile, 3 di tablet, 5 di desktop (gap-6 = 24px).
export const slideSmall = 'snap-start shrink-0 basis-[calc(50%-12px)] md:basis-[calc(33.333%-16px)] lg:basis-[calc(20%-19.2px)]'
