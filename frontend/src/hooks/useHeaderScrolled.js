import { useEffect, useState } from 'react'

// true setelah halaman di-scroll sedikit; dipakai untuk memberi shadow pada header sticky.
export function useHeaderScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [threshold])
  return scrolled
}
