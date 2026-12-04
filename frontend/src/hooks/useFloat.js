import { useLayoutEffect } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion.js'

// Gerakan melayang sangat halus untuk elemen dekoratif. Berhenti saat section keluar layar.
export function useFloat(ref, { x = 10, y = 14, duration = 7 } = {}) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to(el, {
        x,
        y,
        duration,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          toggleActions: 'play pause resume pause',
        },
      })
    })
    return () => ctx.revert()
  }, [ref, x, y, duration])
}
