import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu } from 'lucide-react'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import MobileNavigation from './MobileNavigation.jsx'
import Logo from './Logo.jsx'
import { useHomeContent } from '../../hooks/useHomeContent.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { data } = useHomeContent()
  const items = data?.nav ?? []
  const cta = { label: data?.general?.ctaLabel || 'Book a consultation', href: data?.general?.ctaHref || '/contact' }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-[72px] items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {items.map((i) => (
            <div key={i.id} className="group relative">
              <NavLink to={i.href} className="flex items-center gap-1 py-6 text-sm text-heading hover:text-accent">
                {i.label}
                {i.children.length > 0 && <ChevronDown size={14} aria-hidden="true" />}
              </NavLink>
              {i.children.length > 0 && (
                <ul className="invisible absolute left-0 top-full min-w-48 border border-line bg-white py-2 shadow-card group-focus-within:visible group-hover:visible">
                  {i.children.map((c) => (
                    <li key={c.id}><Link to={c.href} className="block px-4 py-2 text-sm text-heading hover:bg-soft hover:text-accent">{c.label}</Link></li>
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
