import * as Lucide from 'lucide-react'

// Resolves icon names stored in the CMS ("BadgeCheck") to Lucide components.
export default function Icon({ name, size = 24, strokeWidth = 1.25, className = '' }) {
  const Cmp = Lucide[name] ?? Lucide.Circle
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
