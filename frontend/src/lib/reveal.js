import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from './motion.js'

/*
 * Scroll reveal deklaratif. Cukup beri atribut pada elemen:
 *
 *   data-reveal              -> elemen itu sendiri fade-up
 *   data-reveal-group        -> setiap anak langsung muncul berurutan (stagger)
 *   data-reveal-img          -> gambar fade-in + slide pendek
 *   data-reveal-delay="0.2"  -> tambahan delay (detik), opsional
 *
 * Elemen baru (data dari API, pindah halaman) ditemukan otomatis lewat MutationObserver,
 * sehingga halaman tidak perlu memanggil hook animasi sendiri-sendiri.
 */
const SELECTOR = '[data-reveal], [data-reveal-group], [data-reveal-img]'
const CLEAR = 'opacity,visibility,transform'

function configFor(el) {
  if (el.hasAttribute('data-reveal-group')) {
    return { targets: Array.from(el.children), y: 28, duration: 0.8, stagger: 0.1 }
  }
  if (el.hasAttribute('data-reveal-img')) {
    return { targets: [el], y: 32, duration: 1, stagger: 0 }
  }
  return { targets: [el], y: 24, duration: 0.8, stagger: 0 }
}

export function initScrollReveal(root = document.body) {
  if (prefersReducedMotion()) return () => {}

  const seen = new WeakSet()
  const records = []

  const register = (el) => {
    const { targets, y, duration, stagger } = configFor(el)
    if (!targets.length) return
    const delay = parseFloat(el.dataset.revealDelay) || 0
    try {
      gsap.set(targets, { autoAlpha: 0, y })
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () =>
          gsap.to(targets, { autoAlpha: 1, y: 0, duration, stagger, delay, ease: EASE, clearProps: CLEAR }),
      })
      records.push({ el, targets, st })
    } catch {
      // Jangan pernah biarkan konten tetap tersembunyi kalau setup gagal.
      gsap.set(targets, { clearProps: CLEAR })
    }
  }

  const scan = () => {
    // Buang trigger milik halaman yang sudah diganti.
    for (let i = records.length - 1; i >= 0; i--) {
      if (!records[i].el.isConnected) {
        records[i].st.kill()
        records.splice(i, 1)
      }
    }
    root.querySelectorAll(SELECTOR).forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      register(el)
    })
  }

  // Dijalankan sinkron di microtask agar elemen disembunyikan sebelum frame pertama di-paint.
  const observer = new MutationObserver(scan)
  observer.observe(root, { childList: true, subtree: true })
  scan()

  // Font/gambar bisa mengubah tinggi halaman; hitung ulang posisi trigger sekali.
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh, { once: true })
  document.fonts?.ready.then(refresh)

  return () => {
    observer.disconnect()
    window.removeEventListener('load', refresh)
    records.forEach(({ targets, st }) => {
      st.kill()
      gsap.set(targets, { clearProps: CLEAR })
    })
    records.length = 0
  }
}
