import Container from '../common/Container.jsx'
import Icon from '../common/Icon.jsx'

export default function TrustIndicators({ items }) {
  return (
    <section aria-label="Why clients trust us" className="border-b border-line bg-white">
      <Container as="ul" className="grid gap-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((t) => (
          <li key={t.text} className="flex items-center gap-4">
            <Icon name={t.icon} size={34} className="shrink-0 text-heading" />
            <span className="text-sm leading-snug">{t.text}</span>
          </li>
        ))}
      </Container>
    </section>
  )
}
