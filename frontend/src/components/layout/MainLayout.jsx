import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { initScrollReveal } from '../../lib/reveal.js'

export default function MainLayout() {
  const { pathname } = useLocation()

  // Mengaktifkan scroll reveal untuk semua elemen ber-atribut data-reveal* di halaman publik.
  useLayoutEffect(() => initScrollReveal(), [])

  // Pindah halaman selalu mulai dari atas agar transisi & reveal terlihat benar.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        Lompat ke konten
      </a>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
