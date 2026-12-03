import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Search, Twitter, Youtube } from 'lucide-react'
import Container from '../common/Container.jsx'
import Logo from './Logo.jsx'
import { useHomeContent } from '../../hooks/useHomeContent.js'

const brand = { x: Twitter, twitter: Twitter, facebook: Facebook, instagram: Instagram, youtube: Youtube, linkedin: Linkedin }

const col = (title, items = []) => (
  <nav aria-label={title}>
    <h3 className="text-sm font-semibold text-heading">{title}</h3>
    <ul className="mt-4 space-y-2 text-sm">
      {items.map((i) => <li key={i}><Link to="#" className="hover:text-accent">{i}</Link></li>)}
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
                  return <li key={s.platform}><a href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className="hover:text-accent">{Ico ? <Ico size={16} aria-hidden="true" /> : s.platform}</a></li>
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
