import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, X } from 'lucide-react'
import Button from '../common/Button.jsx'

function MobileItem({ item, onClose }) {
  const [expanded, setExpanded] = useState(false)
  const hasChildren = item.children.length > 0
  const panelId = `mobile-sub-${item.id}`

  if (!hasChildren) {
    return <Link to={item.href} onClick={onClose} className="block border-b border-line py-3 text-heading transition-colors hover:text-accent">{item.label}</Link>
  }
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between">
        <Link to={item.href} onClick={onClose} className="flex-1 py-3 text-heading transition-colors hover:text-accent">{item.label}</Link>
        <button
          type="button"
          className="p-3"
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((v) => !v)}
        >
          <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <div id={panelId} hidden={!expanded} className="pb-2">
        {item.children.map((c) => (
          <Link key={c.id} to={c.href} onClick={onClose} className="block py-2.5 pl-5 text-sm text-body transition-colors hover:text-accent">{c.label}</Link>
        ))}
      </div>
    </div>
  )
}

export default function MobileNavigation({ open, onClose, items, cta }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-navy-deep/60 motion-safe:animate-fade-in" onClick={onClose} />
      <div className="absolute right-0 top-0 flex h-full w-[min(320px,90vw)] flex-col overflow-y-auto bg-white p-6 motion-safe:animate-slide-in-right">
        <button className="mb-6 self-end p-2" aria-label="Close menu" onClick={onClose}><X size={24} /></button>
        <nav className="flex flex-col" aria-label="Mobile">
          {items.map((i) => <MobileItem key={i.id} item={i} onClose={onClose} />)}
        </nav>
        <Button as={Link} to={cta.href} onClick={onClose} className="mt-8">{cta.label}</Button>
      </div>
    </div>
  )
}