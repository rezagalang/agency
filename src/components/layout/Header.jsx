import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu } from 'lucide-react'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import MobileNavigation from './MobileNavigation.jsx'
import Logo from './Logo.jsx'
import { useHeaderScrolled } from '../../hooks/useHeaderScrolled.js'
import { useHomeContent } from '../../hooks/useHomeContent.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [closedId, setClosedId] = useState(null) // dropdown yang ditutup paksa setelah item dipilih
  const scrolled = useHeaderScrolled()
  const { data } = useHomeContent()
  const items = data?.nav ?? []
  const cta = { label: data?.general?.ctaLabel || 'Book a consultation', href: data?.general?.ctaHref || '/contact' }

  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-white transition-shadow duration-300 ${scrolled ? 'shadow-card' : ''}`}>
      <Container className="flex h-[72px] items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {items.map((i) => (
            <div key={i.id} className="group relative" onMouseLeave={() => setClosedId((id) => (id === i.id ? null : id))}>
              <NavLink to={i.href} className="relative flex items-center gap-1 py-6 text-sm text-heading transition-colors duration-200 after:absolute after:bottom-[18px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 focus-visible:after:scale-x-100">
                {i.label}
                {i.children.length > 0 && <ChevronDown size={14} aria-hidden="true" className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />}
              </NavLink>
              {i.children.length > 0 && (
                <ul className={`invisible absolute left-0 top-full min-w-48 translate-y-1 border border-line bg-white py-2 opacity-0 shadow-card transition-[opacity,translate,visibility] duration-200 ${closedId === i.id ? '' : 'group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100'}`}>
                  {i.children.map((c) => (
                    <li key={c.id}><Link to={c.href} onClick={(e) => { e.currentTarget.blur(); setClosedId(i.id) }} className="block px-4 py-2 text-sm text-heading transition-colors duration-150 hover:bg-soft hover:text-accent">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Button as={Link} to={cta.href} size="sm" className="h-10">{cta.label}</Button>
        </nav>
        <button className="p-2 lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
      </Container>
      <MobileNavigation open={open} onClose={() => setOpen(false)} items={items} cta={cta} />
    </header>
  )
}