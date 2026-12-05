import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Search, Youtube } from 'lucide-react'
import Container from '../common/Container.jsx'
import Logo from './Logo.jsx'
import { useHomeContent } from '../../hooks/useHomeContent.js'

// Logo X (Twitter lama) — lucide tidak punya logo X, jadi dibuat sebagai SVG inline.
function XLogo({ size = 16, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...rest}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  )
}

const brand = { x: XLogo, twitter: XLogo, facebook: Facebook, instagram: Instagram, youtube: Youtube, linkedin: Linkedin }

// Footer settings hanya menyimpan teks tanpa URL, jadi label dipetakan ke rute
// yang benar-benar ada. Label tanpa halaman dirender sebagai teks biasa — bukan
// link mati ke "#".
const ROUTES = {
  'about us': '/about',
  'case studies': '/case-studies',
  'news & articles': '/blog',
  contact: '/contact',
  home: '/',
  services: '/services',
  blog: '/blog',
}
const toRoute = (label) => ROUTES[String(label).trim().toLowerCase()] ?? null

const col = (title, items = []) => (
  <nav aria-label={title}>
    <h3 className="text-sm font-semibold text-heading">{title}</h3>
    <ul className="mt-4 space-y-2 text-sm">
      {items.map((i) => {
        const href = toRoute(i)
        return (
          <li key={i}>
            {href
              ? <Link to={href} className="transition-colors duration-200 hover:text-accent">{i}</Link>
              : <span>{i}</span>}
          </li>
        )
      })}
    </ul>
  </nav>
)

export default function Footer() {
  const { data } = useHomeContent()
  const f = data?.footer
  return (
    <footer className="border-t border-line bg-white pt-16">
      <Container>
        {f && (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_1fr_1.2fr]">
            <div className="text-sm">
              <Logo className="text-2xl lg:text-3xl" />
              {f.description && <p className="mt-4 max-w-xs">{f.description}</p>}
              {f.phone && <p className="mt-6 font-medium text-accent">Call: <a href={`tel:${f.phone}`}>{f.phone}</a></p>}
              {f.email && <p className="mt-2"><a href={`mailto:${f.email}`}>{f.email}</a></p>}
              {f.address && <p className="mt-2 max-w-[220px]">{f.address}</p>}
            </div>
            {col('Info', f.info)}
            {col('Services', f.services)}
            <div>
              <ul className="flex gap-4 text-sm lg:justify-end">
                {(f.social ?? []).map((s) => {
                  const Ico = brand[s.platform.toLowerCase()]
                  return <li key={s.platform}><a href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className="inline-block transition-[color,translate] duration-200 hover:text-accent motion-safe:hover:-translate-y-0.5">{Ico ? <Ico size={16} aria-hidden="true" /> : s.platform}</a></li>
                })}
              </ul>
              <form role="search" className="relative mt-6" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="footer-search" className="sr-only">Search</label>
                <input id="footer-search" type="search" placeholder="Search..." className="h-11 w-full border border-line px-4 pr-11 text-sm" />
                <button className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center" aria-label="Search"><Search size={16} /></button>
              </form>
            </div>
          </div>
        )}
        <p className="mt-14 border-t border-line py-6 text-xs">{f?.copyright}</p>
      </Container>
    </footer>
  )
}
