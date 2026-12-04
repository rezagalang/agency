import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import Button from '../common/Button.jsx'

export default function MobileNavigation({ open, onClose, items, cta }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-navy-deep/60 motion-safe:animate-fade-in" onClick={onClose} />
      <div className="absolute right-0 top-0 flex h-full w-[min(320px,90vw)] flex-col overflow-y-auto bg-white p-6 motion-safe:animate-slide-in-right">
        <button className="mb-6 self-end p-2" aria-label="Close menu" onClick={onClose}><X size={24} /></button>
        <nav className="flex flex-col" aria-label="Mobile">
          {items.map((i) => (
            <div key={i.id}>
              <Link to={i.href} onClick={onClose} className="block border-b border-line py-3 text-heading transition-colors hover:text-accent">{i.label}</Link>
              {i.children.map((c) => (
                <Link key={c.id} to={c.href} onClick={onClose} className="block border-b border-line py-2.5 pl-5 text-sm transition-colors hover:text-accent">{c.label}</Link>
              ))}
            </div>
          ))}
        </nav>
        <Button as={Link} to={cta.href} onClick={onClose} className="mt-8">{cta.label}</Button>
      </div>
    </div>
  )
}
