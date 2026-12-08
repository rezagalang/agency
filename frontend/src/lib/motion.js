import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Satu-satunya tempat GSAP didaftarkan. Semua komponen mengimpor dari sini.
export { gsap, ScrollTrigger }

export const EASE = 'power3.out'

// Dibaca saat dipanggil (bukan saat modul dimuat) agar selalu mengikuti pengaturan OS terbaru.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
