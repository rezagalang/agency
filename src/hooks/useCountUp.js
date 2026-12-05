import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'

// "20+" -> prefix "", angka 20, suffix "+" ; "97.5%" -> angka 97.5 ; "$1,200" -> pakai pemisah ribuan.
const PARTS = /^(\D*?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/

// Mengisi `ref` (elemen tanpa anak React) dengan hitungan naik saat masuk viewport.
// Teks akhir selalu persis sama dengan `value` asli.
export function useCountUp(ref, value, { duration = 1.8 } = {}) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const text = String(value ?? '')
    el.textContent = text

    const m = PARTS.exec(text)
    if (!m || prefersReducedMotion()) return
    const [, prefix, num, suffix] = m
    const target = parseFloat(num.replace(/,/g, ''))
    if (!Number.isFinite(target) || target === 0) return

    const decimals = (num.split('.')[1] ?? '').length
    const grouped = num.includes(',')
    const fmt = (n) =>
      prefix +
      n.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      }) +
      suffix

    el.textContent = fmt(0)
    const state = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () =>
        gsap.to(state, {
          v: target,
          duration,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = fmt(state.v) },
          onComplete: () => { el.textContent = text },
        }),
    })
    return () => st.kill()
  }, [ref, value, duration])
}
