export default function SectionHeading({ eyebrow, title, align = 'center', invert = false, className = '' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div data-reveal-group className={`${alignCls} ${className}`}>
      {eyebrow && <p className="mb-3 text-sm font-medium text-accent">{eyebrow}</p>}
      <h2 className={`text-3xl lg:text-h2 ${invert ? '!text-white' : ''}`}>{title}</h2>
    </div>
  )
}
