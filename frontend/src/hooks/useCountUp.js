import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'

// "20+" -> prefix "", angka 20, suffix "+" ; "97,5%" -> angka 97,5 ; "Rp1.200" -> pakai pemisah ribuan.
// Format Indonesia: titik = pemisah ribuan, koma = desimal. Format "97.5" (titik desimal) tetap dikenali.
const PARTS = /^(\D*?)(\d[\d.,]*)([\s\S]*)$/

function parseNumber(raw) {
  if (raw.includes(',')) {
    const [int, frac = ''] = raw.split(',')
    return { target: parseFloat(`${int.replace(/\./g, '')}.${frac || '0'}`), decimals: frac.length, grouped: int.includes('.') }
  }
  if (/^\d{1,3}(\.\d{3})+$/.test(raw)) return { target: parseFloat(raw.replace(/\./g, '')), decimals: 0, grouped: true }
  if (raw.includes('.')) return { target: parseFloat(raw), decimals: raw.split('.')[1].length, grouped: false }
  return { target: parseFloat(raw), decimals: 0, grouped: false }
}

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
    const { target, decimals, grouped } = parseNumber(num)
    if (!Number.isFinite(target) || target === 0) return

    const fmt = (n) =>
      prefix +
      n.toLocaleString('id-ID', {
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
